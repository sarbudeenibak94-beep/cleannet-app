// src/components/History.tsx

import React, { useContext } from 'react';
import { AppContext } from '../App';
import { HistoryEntry } from '../types';
import { formatTimeAgo } from '../utils/time'; // <-- Import from the new utility file

// ... (The rest of the component remains exactly the same)
// Component to render a single history item
const HistoryItem = ({ entry }: { entry: HistoryEntry }) => (
    <div className="bg-slate-800/50 p-4 rounded-lg flex items-center justify-between hover:bg-slate-700/50 transition-colors">
      <div>
        <p className="font-semibold text-slate-200 break-all">{entry.url}</p>
        <p className="text-sm text-slate-400">{formatTimeAgo(entry.timestamp)}</p>
      </div>
    </div>
  );
  
  // New component for empty state messages
  const EmptyState = ({ message, icon }: { message: string, icon: React.ReactNode }) => (
      <div className="text-center py-12 px-4 bg-slate-800/50 rounded-lg">
          <div className="text-slate-500 w-16 h-16 mx-auto mb-4">
              {icon}
          </div>
          <p className="text-slate-400 text-lg font-medium">{message}</p>
          <p className="text-slate-500 text-sm mt-1">Your browsing history will appear here.</p>
      </div>
  );
  
  
  const History = () => {
    const context = useContext(AppContext);
  
    if (!context) {
      return null; // Or a loading state
    }
  
    const { browsingHistory, clearHistory, showToast } = context;
  
    const handleClearHistory = () => {
      clearHistory();
      showToast('Browsing history cleared!');
    };
  
    const EmptyHistoryIcon = (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    );
  
    return (
      <div className="animate-fade-in-up space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-slate-100">History</h1>
          {browsingHistory.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="text-sm bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Clear All
            </button>
          )}
        </div>
  
        {browsingHistory.length > 0 ? (
          <div className="space-y-3">
            {browsingHistory.map(entry => (
              <React.Fragment key={entry.id}>
                <HistoryItem entry={entry} />
              </React.Fragment>
            ))}
          </div>
        ) : (
          <EmptyState message="No History Yet" icon={EmptyHistoryIcon} />
        )}
      </div>
    );
  };

export default History;