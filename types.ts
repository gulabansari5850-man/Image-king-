export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type StyleOption = 'Realistic' | 'Illustrative' | 'Cinematic' | 'Anime' | 'Sketch';
export type ResolutionOption = '1K' | '2K' | '4K';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  aspectRatio?: AspectRatio;
  style?: StyleOption;
  resolution?: ResolutionOption;
  timestamp?: number;
}

export interface WireframeSkylineProps {
  isAnimating?: boolean;
}
