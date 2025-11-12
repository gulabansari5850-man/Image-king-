import React from 'react';
import type { GeneratedImage } from '../types';
import { downloadImage } from './utils';

interface ImageHistoryProps {
  images: GeneratedImage[];
  onUnsave: (image: GeneratedImage) => void;
}

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
  );

const UnsaveIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.006a.75.75 0 0 1-.749.695H7.032a.75.75 0 0 1-.749-.695L5.279 6.663l-.21.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.499-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
    </svg>
);


const HistoryItem: React.FC<{ image: GeneratedImage; onUnsave: (image: GeneratedImage) => void; }> = ({ image, onUnsave }) => {
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const filename = `${image.prompt.substring(0, 30).replace(/\s/g, '_')}.jpeg`;
    downloadImage(image.url, filename);
  };

  const handleUnsave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUnsave(image);
  };

  return (
    <div className="relative group aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer transition-all duration-300 hover:ring-2 ring-cyan-400/80">
      <img
        src={image.url}
        alt={image.prompt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
        <p className="text-white text-xs line-clamp-2 mb-2">{image.prompt}</p>
        <div className="flex items-center justify-between">
            <button onClick={handleDownload} className="self-start bg-white/10 backdrop-blur-sm text-white text-xs font-bold py-1 px-2 rounded hover:bg-white/30 transition-colors duration-200 flex items-center">
                <DownloadIcon className="w-4 h-4 mr-1"/> Download
            </button>
            <button onClick={handleUnsave} title="Remove from saved" className="bg-black/40 text-white rounded-full p-1.5 hover:bg-red-500/80 hover:text-white transition-colors duration-200 z-10">
                <UnsaveIcon className="w-4 h-4" />
            </button>
        </div>
      </div>
    </div>
  );
};

export const ImageHistory: React.FC<ImageHistoryProps> = ({ images, onUnsave }) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-white/10">
      <h2 
        className="text-3xl font-bold mb-6 text-cyan-300 text-glow"
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        Saved Creations
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-2">
        {images.map((image) => (
          <HistoryItem key={image.id} image={image} onUnsave={onUnsave} />
        ))}
      </div>
    </div>
  );
};