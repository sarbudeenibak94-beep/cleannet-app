// src/components/Browser.tsx

import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../App';
import Loader from './Loader';

const ControlButton = ({ onClick, path, disabled = false, ariaLabel }: { onClick: () => void; path: string; disabled?: boolean; ariaLabel: string }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={ariaLabel}
    className="p-2 rounded-full text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 disabled:text-slate-600 disabled:bg-transparent"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
    </svg>
  </button>
);

const Browser = () => {
  const context = useContext(AppContext);
  const [inputValue, setInputValue] = useState('https://www.google.com');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    handleNavigate();
  }, []); 

  if (!context) return null;

  const { handleBack, canGoBack, addToHistory, isIncognitoMode, setIsIncognitoMode } = context;

  const handleNavigate = () => {
    if (!inputValue) return;
    setIsLoading(true);
    let url = inputValue;
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    
    if (iframeRef.current) {
        iframeRef.current.src = `http://localhost:3001/proxy?url=${encodeURIComponent(url)}`;
    }

    if (!isIncognitoMode) {
      addToHistory(url);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleNavigate();
    }
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const iframeClasses = `w-full h-full border-0 bg-white transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`;

  return (
    // ** FIX **: Use flex-grow instead of h-full and add pb-20 for the BottomNav
    <div className="flex-grow flex flex-col bg-slate-800 shadow-2xl animate-fade-in pb-20">
      {/* Browser Controls Header */}
      <div className="flex items-center p-2 bg-slate-800/80 backdrop-blur-sm border-b border-slate-700">
        <ControlButton onClick={handleBack} path="M15 19l-7-7 7-7" disabled={!canGoBack} ariaLabel="Go back" />

        <div className="flex-grow mx-2 relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search or enter URL"
            className="w-full bg-slate-700 text-slate-200 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <ControlButton onClick={() => setIsIncognitoMode(!isIncognitoMode)} path={isIncognitoMode ? "M12 1.5c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 1.5 12 1.5zM12 21a9 9 0 100-18 9 9 0 000 18z" : "M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"} ariaLabel="Toggle Incognito Mode" />
      </div>

      <div className="flex-grow overflow-hidden relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-800 z-10">
            <Loader size="12" />
          </div>
        )}
        <iframe
          ref={iframeRef}
          title="Browser"
          className={iframeClasses}
          sandbox="allow-scripts allow-same-origin allow-forms"
          onLoad={handleIframeLoad}
        />
      </div>
    </div>
  );
};

export default Browser;