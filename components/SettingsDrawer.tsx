import React from 'react';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onClearSession: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  isOpen,
  onClose,
  onClearSession,
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-ink-light border-t border-white/10 rounded-t-2xl p-6 z-50 transform transition-transform duration-300 ease-out">
        <div className="max-w-md mx-auto">
          {/* Handle bar */}
          <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-6" />
          
          {/* Title */}
          <h2 
            className="text-xl font-semibold mb-6 text-gray-100"
            style={{ fontFamily: "'Clash Display', sans-serif" }}
          >
            Studio Settings
          </h2>
          
          {/* Model info */}
          <div className="mb-6 pb-6 border-b border-white/10">
            <p className="font-mono text-xs text-gray-400 mb-1">Model</p>
            <p className="font-mono text-sm text-gray-200">gemini-2.0-flash-exp</p>
          </div>
          
          {/* API Key status */}
          <div className="mb-6 pb-6 border-b border-white/10">
            <p className="font-mono text-xs text-gray-400 mb-1">Key Status</p>
            <p className="font-mono text-sm text-cyan-400">
              present · embedded in build
            </p>
            <p className="font-mono text-[10px] text-gray-500 mt-2">
              Note: For public distribution, route the API key through a proxy server instead of embedding.
            </p>
          </div>
          
          {/* Clear session */}
          <div className="mb-6">
            <button
              onClick={() => {
                onClearSession();
                onClose();
              }}
              className="w-full py-3 px-4 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors font-mono text-sm"
            >
              Clear This Session
            </button>
          </div>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors font-body text-sm text-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
};
