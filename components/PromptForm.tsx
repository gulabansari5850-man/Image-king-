import React, { useState } from 'react';
import type { AspectRatio } from '../types';

interface PromptFormProps {
  onGenerate: (prompt: string, aspectRatio: AspectRatio) => void;
  isLoading: boolean;
}

const AspectRatioIcon: React.FC<{ ratio: string }> = ({ ratio }) => {
  const [w, h] = ratio.split(':').map(Number);
  const isTall = h > w;
  const width = isTall ? 'w-3' : 'w-5';
  const height = isTall ? 'h-5' : 'h-3';
  return <div className={`border-2 border-current rounded-sm ${width} ${height}`}></div>
}

const RocketIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a12.022 12.022 0 0 0-5.84 0m5.84 0a11.953 11.953 0 0 1-2.62 3.31m-2.62-3.31a11.953 11.953 0 0 0-2.62 3.31m-2.62-3.31a6 6 0 0 1 11.68 0 12.022 12.022 0 0 1-5.84 0M12 4.5v.01" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 18.75.393.393a.75.75 0 0 0 1.06-1.06L12 18.75Zm-1.06-1.06.393-.393m-.393.393-.393.393a.75.75 0 0 0 1.06 1.06Zm1.06 1.06-.393.393m.393-.393.393-.393a.75.75 0 0 0-1.06-1.06Zm-1.06-1.06-.393.393m.393-.393-.393.393a.75.75 0 0 0 1.06 1.06Z" />
    </svg>
  );
  

export const PromptForm: React.FC<PromptFormProps> = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt, aspectRatio);
    }
  };
  
  const aspectRatios: AspectRatio[] = ['16:9', '4:3', '1:1', '3:4', '9:16'];

  return (
    <div className="bg-black/20 backdrop-blur-sm border border-white/10 p-6 rounded-2xl shadow-2xl shadow-fuchsia-500/10 sticky top-24">
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="prompt" className="block text-lg font-bold text-cyan-300 mb-2 text-glow" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Enter Your Vision
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic lion wearing a crown, cinematic lighting"
            className="w-full h-36 p-3 bg-black/20 border-2 border-white/20 rounded-lg focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition duration-200 text-gray-200 placeholder-gray-500 resize-none"
            required
          />
        </div>
        <div className="mb-8">
          <label className="block text-lg font-bold text-cyan-300 mb-3 text-glow" style={{ fontFamily: "'Orbitron', sans-serif" }}>Aspect Ratio</label>
          <div className="flex justify-between items-center gap-2">
            {aspectRatios.map((ratio) => (
              <button
                key={ratio}
                type="button"
                onClick={() => setAspectRatio(ratio)}
                title={ratio}
                className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-200 border-2 ${
                  aspectRatio === ratio
                    ? 'bg-cyan-500/30 border-cyan-400 ring-2 ring-cyan-400 text-cyan-300'
                    : 'bg-black/20 border-white/20 text-gray-400 hover:border-cyan-400 hover:text-white'
                }`}
              >
                <AspectRatioIcon ratio={ratio} />
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="w-full flex items-center justify-center text-lg font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 text-white shadow-lg shadow-fuchsia-500/30 hover:shadow-xl hover:shadow-cyan-500/40 focus:outline-none focus:ring-4 focus:ring-fuchsia-500/50 btn-animated-gradient"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
            <RocketIcon className="w-6 h-6 mr-2" />
            Generate
            </>
          )}
        </button>
      </form>
    </div>
  );
};
