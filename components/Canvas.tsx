import React from 'react';
import type { GeneratedImage, WireframeSkylineProps } from '../types';

interface CanvasProps {
  images: GeneratedImage[];
  activeIndex: number;
  isLoading: boolean;
  error: string | null;
  elapsedTime: number;
}

// Wireframe skyline component for idle state
const WireframeSkyline: React.FC<WireframeSkylineProps> = ({ isAnimating }) => {
  return (
    <svg 
      viewBox="0 0 400 300" 
      className="w-full h-full opacity-20"
      style={{ animation: isAnimating ? 'none' : 'holo-drift 8s ease-in-out infinite' }}
    >
      {/* Building silhouettes */}
      <path 
        d="M0 300 L0 200 L20 200 L20 150 L40 150 L40 220 L60 220 L60 120 L90 120 L90 250 L110 250 L110 100 L140 100 L140 280 L160 280 L160 140 L180 140 L180 200 L200 200 L200 80 L230 80 L230 260 L250 260 L250 130 L270 130 L270 220 L290 220 L290 160 L310 160 L310 240 L330 240 L330 110 L350 110 L350 200 L370 200 L370 270 L400 270 L400 300 Z" 
        fill="none" 
        stroke="#00f5ff" 
        strokeWidth="0.5"
        className="opacity-60"
      />
      {/* Secondary buildings */}
      <path 
        d="M10 300 L10 240 L30 240 L30 190 L50 190 L50 260 L70 260 L70 170 L95 170 L95 280 L120 280 L120 150 L145 150 L145 250 L165 250 L165 180 L185 180 L185 230 L205 230 L205 120 L225 120 L225 270 L245 270 L245 160 L265 160 L265 240 L285 240 L285 190 L305 190 L305 260 L325 260 L325 140 L345 140 L345 220 L365 220 L365 290 L400 290" 
        fill="none" 
        stroke="#00f5ff" 
        strokeWidth="0.3"
        className="opacity-40"
      />
      {/* Windows dots */}
      {[...Array(30)].map((_, i) => (
        <rect 
          key={i}
          x={30 + (i % 10) * 35} 
          y={100 + Math.floor(i / 10) * 40} 
          width="2" 
          height="3" 
          fill="#00f5ff"
          className="opacity-30"
        />
      ))}
    </svg>
  );
};

export const Canvas: React.FC<CanvasProps> = ({ 
  images, 
  activeIndex, 
  isLoading, 
  error, 
  elapsedTime 
}) => {
  const currentImage = images[activeIndex];
  const promptPreview = currentImage?.prompt.split(' ').slice(0, 4).join(' ') || '';

  return (
    <div 
      className="main-canvas relative w-full h-full rounded-2xl overflow-hidden edge-glow-cyan bg-slate-ink-light/50 backdrop-blur-sm"
      style={{ minHeight: '50vh' }}
    >
      {/* Loading state - developing sweep */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <WireframeSkyline isAnimating={true} />
          {/* Developing overlay */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"
            style={{
              animation: 'develop-sweep 2s cubic-bezier(0.4, 0, 0.2, 1)',
              clipPath: 'inset(0 0 0 0)'
            }}
          />
          {/* Timer in corner */}
          <div className="absolute top-4 right-4 font-mono text-xs text-gray-400">
            {elapsedTime}s
          </div>
          {/* Ghost caption */}
          {promptPreview && (
            <div 
              className="absolute top-4 left-4 font-display italic text-lg text-white/30 truncate max-w-[60%]"
              style={{ fontFamily: "'Clash Display', sans-serif" }}
            >
              {promptPreview}…
            </div>
          )}
        </div>
      )}

      {/* Error state */}
      {error && !isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <WireframeSkyline />
          <p className="font-body text-base text-gray-300 text-center mt-4">
            {error}
          </p>
        </div>
      )}

      {/* Image display */}
      {!isLoading && currentImage && (
        <div className="relative w-full h-full">
          <img
            src={currentImage.url}
            alt={currentImage.prompt}
            className="w-full h-full object-cover developing-image zoom-reveal"
          />
          {/* Chromatic fringe effect at bottom edge */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-cyan-500/50 via-transparent to-magenta-500/50" />
          
          {/* Timer overlay */}
          <div className="absolute top-4 right-4 font-mono text-xs text-gray-400 bg-black/30 px-2 py-1 rounded">
            {elapsedTime}s
          </div>
          
          {/* Prompt preview */}
          <div 
            className="absolute top-4 left-4 font-display italic text-lg text-white/30 truncate max-w-[60%] pointer-events-none"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            {promptPreview}…
          </div>
        </div>
      )}

      {/* Empty state - idle skyline */}
      {!isLoading && !currentImage && !error && (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <WireframeSkyline />
        </div>
      )}
    </div>
  );
};
