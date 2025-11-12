import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ImageDisplay } from './components/ImageDisplay';
import { ImageHistory } from './components/ImageHistory';
import { generateImage as generateImageService } from './services/geminiService';
import type { GeneratedImage, AspectRatio } from './types';

const App: React.FC = () => {
  const [currentImages, setCurrentImages] = useState<GeneratedImage[]>([]);
  const [savedImages, setSavedImages] = useState<GeneratedImage[]>(() => {
    try {
      const item = window.localStorage.getItem('savedImages');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return [];
    }
  });
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('savedImages', JSON.stringify(savedImages));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [savedImages]);

  const handleGenerateImage = useCallback(async (prompt: string, aspectRatio: AspectRatio) => {
    setIsLoading(true);
    setError(null);
    setCurrentImages([]);
    try {
      const base64Images = await generateImageService(prompt, aspectRatio);
      const generationTimestamp = new Date().toISOString();
      const newImages: GeneratedImage[] = base64Images.map((base64Image, index) => ({
        id: `${generationTimestamp}-${index}`,
        url: `data:image/jpeg;base64,${base64Image}`,
        prompt,
        aspectRatio,
      }));
      setCurrentImages(newImages);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleToggleSave = useCallback((imageToToggle: GeneratedImage) => {
    setSavedImages(prevSaved => {
      const isSaved = prevSaved.some(img => img.id === imageToToggle.id);
      if (isSaved) {
        return prevSaved.filter(img => img.id !== imageToToggle.id);
      } else {
        return [imageToToggle, ...prevSaved];
      }
    });
  }, []);

  return (
    <div className="min-h-screen text-gray-200" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl shadow-cyan-500/10 p-4 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <PromptForm onGenerate={handleGenerateImage} isLoading={isLoading} />
              </div>
              <div className="lg:col-span-8">
                <ImageDisplay 
                  images={currentImages} 
                  isLoading={isLoading} 
                  error={error}
                  savedImages={savedImages}
                  onToggleSave={handleToggleSave}
                />
              </div>
            </div>
            <ImageHistory images={savedImages} onUnsave={handleToggleSave} />
        </div>
      </main>
    </div>
  );
};

export default App;