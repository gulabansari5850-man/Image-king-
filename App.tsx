import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Composer } from './components/Composer';
import { Canvas } from './components/Canvas';
import { HistoryRail } from './components/HistoryRail';
import { SettingsDrawer } from './components/SettingsDrawer';
import { generateImage as generateImageService } from './services/geminiService';
import type { GeneratedImage, StyleOption, ResolutionOption } from './types';

const PLACEHOLDER_PROMPTS = [
  "a rain-slicked alley at blue hour…",
  "a brass automaton reading by candlelight…",
  "neon megacity after rain, cinematic, volumetric light…",
  "abandoned cathedral overtaken by bioluminescent vines…",
  "lonely lighthouse keeper tending a quantum beacon…",
];

const App: React.FC = () => {
  const [currentImages, setCurrentImages] = useState<GeneratedImage[]>([]);
  const [savedImages, setSavedImages] = useState<GeneratedImage[]>(() => {
    try {
      const item = window.localStorage.getItem('darkroom_negatives');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return [];
    }
  });
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption>('Cinematic');
  const [selectedResolution, setSelectedResolution] = useState<ResolutionOption>('4K');
  const [developStartTime, setDevelopStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Timer during development
  useEffect(() => {
    if (isLoading && developStartTime) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - developStartTime) / 1000));
      }, 100);
      
      return () => clearInterval(interval);
    }
  }, [isLoading, developStartTime]);

  useEffect(() => {
    try {
      window.localStorage.setItem('darkroom_negatives', JSON.stringify(savedImages));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [savedImages]);

  const handleGenerateImage = useCallback(async (prompt: string) => {
    if (!isOnline) {
      setError("No signal — the studio needs a connection to reach Gemini.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setCurrentImages([]);
    setDevelopStartTime(Date.now());
    setElapsedTime(0);
    
    // Haptic feedback on start
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
    
    try {
      const base64Images = await generateImageService(prompt, selectedResolution);
      const generationTimestamp = new Date().toISOString();
      const newImages: GeneratedImage[] = base64Images.map((base64Image, index) => ({
        id: `${generationTimestamp}-${index}`,
        url: `data:image/jpeg;base64,${base64Image}`,
        prompt,
        style: selectedStyle,
        resolution: selectedResolution,
      }));
      setCurrentImages(newImages);
      setActiveImageIndex(0);
      
      // Haptic feedback on completion
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([10, 50, 10]);
      }
    } catch (err) {
      console.error(err);
      setError("The model wrote words but no picture. Push it toward something visual.");
      
      // Magenta flash effect
      const canvas = document.querySelector('.main-canvas');
      if (canvas) {
        canvas.classList.add('error-flash');
        setTimeout(() => canvas.classList.remove('error-flash'), 500);
      }
    } finally {
      setIsLoading(false);
      setDevelopStartTime(null);
    }
  }, [isOnline, selectedStyle, selectedResolution]);
  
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

  const handleSelectFromHistory = useCallback((image: GeneratedImage) => {
    setCurrentImages([image]);
    setActiveImageIndex(0);
  }, []);

  const handleClearSession = useCallback(() => {
    setCurrentImages([]);
    setError(null);
    setElapsedTime(0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ fontFamily: "'Public Sans', sans-serif" }}>
      {/* Offline banner */}
      {!isOnline && (
        <div className="offline-banner bg-amber-900/80 backdrop-blur-sm text-amber-100 text-center py-2 font-mono text-xs z-50">
          No signal — the studio needs a connection to reach Gemini
        </div>
      )}
      
      <Header onOpenSettings={() => setSettingsOpen(true)} />
      
      <main className="flex-1 flex flex-col px-4 pb-4 max-w-5xl mx-auto w-full relative z-10">
        {/* Canvas - upper two-thirds */}
        <div className="flex-1 min-h-[50vh] mb-4">
          <Canvas 
            images={currentImages}
            activeIndex={activeImageIndex}
            isLoading={isLoading}
            error={error}
            elapsedTime={elapsedTime}
          />
        </div>
        
        {/* History Rail */}
        <div className="mb-4">
          <HistoryRail 
            images={savedImages}
            onSelect={handleSelectFromHistory}
            onUnsave={handleToggleSave}
          />
        </div>
        
        {/* Composer */}
        <div className="">
          <Composer 
            onGenerate={handleGenerateImage}
            isLoading={isLoading}
            selectedStyle={selectedStyle}
            selectedResolution={selectedResolution}
            onStyleChange={setSelectedStyle}
            onResolutionChange={setSelectedResolution}
            placeholderPrompts={PLACEHOLDER_PROMPTS}
          />
        </div>
      </main>
      
      {/* Settings Drawer */}
      <SettingsDrawer 
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onClearSession={handleClearSession}
      />
    </div>
  );
};

export default App;