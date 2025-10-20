// src/components/BottomNav.tsx

import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Tab } from '../types';

// NavIcon component remains the same
const NavIcon = ({
    path,
    isActive,
    label,
  }: {
    path: string;
    isActive: boolean;
    label: string;
  }) => {
    const color = isActive ? 'text-primary' : 'text-slate-400 hover:text-primary-light';
    return (
      <div className="flex flex-col items-center justify-center w-full">
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d={path} />
        </svg>
        <span className={`text-xs mt-1 font-medium transition-colors ${color}`}>{label}</span>
      </div>
    );
  };
  

const BottomNav = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { activeTab, handleTabChange } = context;

  const navItems = [
    { tab: Tab.Protection, label: 'Protection', path: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
    { tab: Tab.Browser, label: 'Browser', path: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    { tab: Tab.Stats, label: 'Stats', path: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" },
    { tab: Tab.History, label: 'History', path: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" },
    { tab: Tab.Settings, label: 'Settings', path: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-slate-800/80 backdrop-blur-lg border-t border-slate-700 shadow-t-xl z-50">
      <div className="max-w-4xl mx-auto h-full">
        <div className="flex justify-around items-center h-full" role="tablist">
          {navItems.map(({ tab, label, path }) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className="flex-1 h-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded"
              role="tab"
              aria-selected={activeTab === tab} // <-- Use aria-selected for tabs
              aria-label={label}
            >
              <NavIcon path={path} isActive={activeTab === tab} label={label} />
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;