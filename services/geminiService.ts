
import { GoogleGenAI } from "@google/genai";
import type { AspectRatio } from '../types';

export const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 4,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytesArray: string[] = response.generatedImages.map(img => img.image.imageBytes);
      return base64ImageBytesArray;
    } else {
      throw new Error("No images were generated. The response may have been blocked.");
    }
  } catch(error) {
    console.error("Error generating image with Gemini API:", error);
    throw new Error("Failed to generate images. Please check your prompt or API key.");
  }
};