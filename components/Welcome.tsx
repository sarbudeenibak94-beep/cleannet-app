// src/components/Welcome.tsx

import React from 'react';

const CheckIcon = () => (
  <svg 
    className="w-6 h-6 text-primary-light mr-3 flex-shrink-0" 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

interface WelcomeProps {
  onDismiss: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onDismiss }) => {
  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full p-8 border border-slate-700 animate-fade-in-up">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Welcome to CleanNet!</h1>
          <p className="text-slate-400">Your new shield for a cleaner, safer internet.</p>
        </div>
        <div className="space-y-4 mb-8">
          <div className="flex items-start">
            <CheckIcon />
            <p className="text-slate-300"><strong className="font-semibold text-slate-200">Block Ads & Trackers:</strong> Enjoy a faster, clutter-free web experience everywhere.</p>
          </div>
          <div className="flex items-start">
            <CheckIcon />
            <p className="text-slate-300"><strong className="font-semibold text-slate-200">Browse Privately:</strong> Use our built-in browser for secure, anonymous surfing.</p>
          </div>
          <div className="flex items-start">
            <CheckIcon />
            <p className="text-slate-300"><strong className="font-semibold text-slate-200">View Your Stats:</strong> See how many threats we've blocked and monitor your protection.</p>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-opacity-50"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Welcome;