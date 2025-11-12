import React from 'react';
import type { GeneratedImage } from '../types';
import { downloadImage, getAspectRatioClass } from './utils';

interface ImageDisplayProps {
  images: GeneratedImage[];
  isLoading: boolean;
  error: string | null;
  savedImages: GeneratedImage[];
  onToggleSave: (image: GeneratedImage) => void;
}

const DownloadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

const StarIcon: React.FC<{ className?: string, filled?: boolean }> = ({ className, filled }) => (
    filled ? (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006Z" clipRule="evenodd" />
      </svg>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.31h5.414c.495 0 .742.668.358.974l-4.36 3.16a.562.562 0 0 0-.182.557l1.635 5.454c.159.526-.436.953-.906.634L12.5 16.81a.562.562 0 0 0-.62 0l-4.833 2.927c-.47.285-1.065-.108-.906-.634l1.635-5.454a.562.562 0 0 0-.182-.557l-4.36-3.16c-.384-.278-.137-.974.358-.974h5.414a.562.562 0 0 0 .475-.31l2.125-5.111Z" />
      </svg>
    )
  );

const ImageCard: React.FC<{ image: GeneratedImage; isSaved: boolean; onToggleSave: (image: GeneratedImage) => void; }> = ({ image, isSaved, onToggleSave }) => {
    const handleDownload = () => {
        const filename = `${image.prompt.substring(0, 30).replace(/\s/g, '_')}_${image.id.slice(-1)}.jpeg`;
        downloadImage(image.url, filename);
    };

    const handleSave = () => {
        onToggleSave(image);
    }
    
    const aspectRatioClass = getAspectRatioClass(image.aspectRatio);

    return (
        <div className="relative group w-full">
            <div className={`relative w-full ${aspectRatioClass} rounded-lg overflow-hidden bg-black/30 transition-all duration-300 group-hover:ring-2 ring-fuchsia-500/80`}>
                <img
                    src={image.url}
                    alt={image.prompt}
                    className="w-full h-full object-cover shadow-lg"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                    <p className="text-white text-center text-sm mb-4 hidden lg:block">{image.prompt}</p>
                     <div className="flex items-center gap-3">
                        <button onClick={handleSave} title={isSaved ? "Unsave" : "Save"} className="bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-400 ring-offset-2 ring-offset-black/50 transition-all">
                            <StarIcon className="w-6 h-6 text-yellow-400" filled={isSaved}/>
                        </button>
                        <button onClick={handleDownload} title="Download" className="bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 ring-offset-2 ring-offset-black/50 transition-all">
                            <DownloadIcon className="w-6 h-6"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const CosmicOrbPlaceholder: React.FC<{aspectRatioClass: string}> = ({aspectRatioClass}) => (
    <div className={`w-full ${aspectRatioClass} flex items-center justify-center bg-black/30 rounded-lg`}>
        <div className="w-1/3 h-1/3 bg-gradient-to-tr from-fuchsia-600 to-cyan-400 rounded-full cosmic-orb shadow-2xl shadow-cyan-500/50"></div>
    </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ images, isLoading, error, savedImages, onToggleSave }) => {
  const renderContent = () => {
    if (isLoading) {
      const aspectRatioClass = 'aspect-square'; // Default for loading
      return (
        <div className="grid grid-cols-2 gap-4 w-full">
            {Array.from({ length: 4 }).map((_, index) => (
              <CosmicOrbPlaceholder key={index} aspectRatioClass={aspectRatioClass} />
            ))}
        </div>
      );
    }
    if (error) {
      return (
        <div className="w-full aspect-video flex flex-col items-center justify-center bg-red-900/20 border-2 border-red-500/50 text-red-300 p-4 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-red-400 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
           <p className="font-bold text-lg" style={{fontFamily: "'Orbitron', sans-serif"}}>Generation Failed</p>
           <p className="text-sm mt-2 text-center text-red-300/80">{error}</p>
        </div>
      );
    }
    if (images.length > 0) {
      return (
        <div className="grid grid-cols-2 gap-4 w-full">
          {images.map((image) => {
            const isSaved = savedImages.some(savedImg => savedImg.id === image.id);
            return <ImageCard key={image.id} image={image} isSaved={isSaved} onToggleSave={onToggleSave} />
          })}
        </div>
      );
    }
    return (
        <div className="w-full aspect-video flex flex-col items-center justify-center bg-black/30 rounded-lg border-2 border-dashed border-white/10">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-cyan-400/50 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.158 0a.225.225 0 0 1 .225-.225h.008a.225.225 0 0 1 .225.225v.008a.225.225 0 0 1-.225.225h-.008a.225.225 0 0 1-.225-.225v-.008Z" />
            </svg>
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-500" style={{ fontFamily: "'Orbitron', sans-serif" }}>Masterpieces Await</h2>
            <p className="text-gray-400 mt-2">Fill out the form to conjure your first images.</p>
        </div>
    );
  };
  
  return (
    <div className="w-full h-full flex items-center justify-center">
      {renderContent()}
    </div>
  );
};