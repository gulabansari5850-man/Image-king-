import React from 'react';

const CrownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    style={{ filter: "drop-shadow(0 0 5px currentColor)" }}
  >
    <path d="M12 2L8.25 8.5L2 9.25L7 14L5.5 21L12 17.5L18.5 21L17 14L22 9.25L15.75 8.5L12 2Z" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-black/10 backdrop-blur-lg sticky top-0 z-10 py-4">
      <div className="container mx-auto flex items-center justify-center">
        <CrownIcon className="w-8 h-8 text-yellow-300 mr-3" />
        <h1 
          className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-500 text-glow"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Image King
        </h1>
      </div>
    </header>
  );
};