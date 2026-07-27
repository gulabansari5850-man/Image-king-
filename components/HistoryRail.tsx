import React from 'react';
import type { GeneratedImage } from '../types';

interface HistoryRailProps {
  images: GeneratedImage[];
  onSelect: (image: GeneratedImage) => void;
  onUnsave: (image: GeneratedImage) => void;
}

export const HistoryRail: React.FC<HistoryRailProps> = ({ 
  images, 
  onSelect, 
  onUnsave 
}) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      {/* Filmstrip rail */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => onSelect(image)}
            className="filmstrip-item flex-shrink-0 group relative"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Thumbnail */}
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-ink-light/50 border border-white/10 group-hover:border-cyan-500/50 transition-colors">
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Prompt preview below thumbnail */}
            <div className="mt-1.5 max-w-[80px]">
              <p className="font-mono text-[10px] text-gray-500 truncate">
                {image.prompt.slice(0, 20)}…
              </p>
              {image.resolution && (
                <span className="font-mono text-[9px] text-gray-600">
                  {image.resolution}
                </span>
              )}
            </div>
            
            {/* Unsave button on hover */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUnsave(image);
              }}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              aria-label="Remove from history"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="10" 
                height="10" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
                className="text-white"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </button>
        ))}
      </div>
    </div>
  );
};
