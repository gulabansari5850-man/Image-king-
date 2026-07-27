import React, { useState, useEffect, useRef } from 'react';
import type { StyleOption, ResolutionOption } from '../types';

interface ComposerProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  selectedStyle: StyleOption;
  selectedResolution: ResolutionOption;
  onStyleChange: (style: StyleOption) => void;
  onResolutionChange: (resolution: ResolutionOption) => void;
  placeholderPrompts: string[];
}

const STYLE_OPTIONS: StyleOption[] = ['Realistic', 'Illustrative', 'Cinematic', 'Anime', 'Sketch'];
const RESOLUTION_OPTIONS: ResolutionOption[] = ['1K', '2K', '4K'];

export const Composer: React.FC<ComposerProps> = ({
  onGenerate,
  isLoading,
  selectedStyle,
  selectedResolution,
  onStyleChange,
  onResolutionChange,
  placeholderPrompts,
}) => {
  const [prompt, setPrompt] = useState<string>('');
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState<string>('');
  const [placeholderIndex, setPlaceholderIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Typing effect for placeholder
  useEffect(() => {
    const currentPlaceholder = placeholderPrompts[placeholderIndex];
    const typingSpeed = isDeleting ? 30 : 60;
    const pauseTime = 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentPlaceholder.length) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && charIndex === 0) {
        // Move to next placeholder
        setIsDeleting(false);
        setPlaceholderIndex((prev) => (prev + 1) % placeholderPrompts.length);
      } else {
        // Type or delete character
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
        setDisplayedPlaceholder(currentPlaceholder.slice(0, charIndex + (isDeleting ? 0 : 1)));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, placeholderIndex, placeholderPrompts]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [prompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt.trim());
      setPrompt('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="relative bg-slate-ink-light/30 backdrop-blur-md rounded-2xl border border-white/10 p-4"
    >
      <div className="flex items-end gap-3">
        {/* Prompt field */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={displayedPlaceholder || "Describe what you want to create…"}
            disabled={isLoading}
            rows={1}
            className="w-full bg-transparent text-gray-100 placeholder-gray-500 font-body text-base resize-none focus:outline-none min-h-[24px]"
            style={{ 
              fontFamily: "'Public Sans', sans-serif",
              caretColor: '#ff6b35'
            }}
          />
          {/* Ember caret styling via CSS */}
          <style>{`
            textarea:focus {
              outline: none;
            }
          `}</style>
        </div>

        {/* Selectors and Generate orb */}
        <div className="flex items-center gap-2">
          {/* Style selector */}
          <div className="relative group">
            <button
              type="button"
              className="font-mono text-xs px-3 py-2 rounded-md border border-white/10 hover:border-white/20 text-gray-400 hover:text-gray-200 transition-colors"
            >
              Style · {selectedStyle}
            </button>
            {/* Bottom sheet style options */}
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block z-30">
              <div className="bg-slate-ink-light border border-white/10 rounded-lg shadow-xl overflow-hidden min-w-[140px]">
                {STYLE_OPTIONS.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => onStyleChange(style)}
                    className={`w-full text-left px-4 py-2 font-mono text-xs hover:bg-white/5 transition-colors ${
                      selectedStyle === style ? 'text-cyan-400' : 'text-gray-400'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Resolution selector */}
          <div className="relative group">
            <button
              type="button"
              className="font-mono text-xs px-3 py-2 rounded-md border border-white/10 hover:border-white/20 text-gray-400 hover:text-gray-200 transition-colors"
            >
              Res · {selectedResolution}
            </button>
            {/* Bottom sheet resolution options */}
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block z-30">
              <div className="bg-slate-ink-light border border-white/10 rounded-lg shadow-xl overflow-hidden min-w-[100px]">
                {RESOLUTION_OPTIONS.map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => onResolutionChange(res)}
                    className={`w-full text-left px-4 py-2 font-mono text-xs hover:bg-white/5 transition-colors ${
                      selectedResolution === res ? 'text-cyan-400' : 'text-gray-400'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate orb */}
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className={`generate-orb w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              isLoading || !prompt.trim() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            style={{
              background: 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)',
              boxShadow: isLoading ? 'none' : undefined
            }}
          >
            {isLoading ? (
              <svg 
                className="animate-spin w-5 h-5 text-white" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24"
              >
                <circle 
                  className="opacity-25" 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="currentColor" 
                  strokeWidth="3"
                />
                <path 
                  className="opacity-75" 
                  fill="currentColor" 
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            ) : (
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="currentColor"
                className="text-white"
              >
                <circle cx="12" cy="12" r="6" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};
