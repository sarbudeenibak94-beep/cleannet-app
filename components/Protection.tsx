// src/components/Protection.tsx

import React, { useContext } from 'react';
import { AppContext } from '../App';
import { AppInfo } from '../types';

// Refreshed SVG Icon with Tailwind classes for better styling
const ShieldIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6.75a.75.75 0 001.5 0V6zM12 18.75a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" />
  </svg>
);

const Protection = () => {
  const context = useContext(AppContext);
  if (!context) return null;

  const { isProtectionOn, setIsProtectionOn, apps, setApps, showToast } = context;

  const toggleAppProtection = (id: number) => {
    const newApps = apps.map(app =>
      app.id === id ? { ...app, protected: !app.protected } : app
    );
    setApps(newApps);
    const app = newApps.find(a => a.id === id);
    if (app) {
      showToast(`${app.name} protection ${app.protected ? 'enabled' : 'disabled'}`);
    }
  };

  const statusColor = isProtectionOn ? 'text-green-400' : 'text-amber-400';
  const statusBg = isProtectionOn ? 'bg-green-500/10' : 'bg-amber-500/10';
  const buttonColor = isProtectionOn ? 'bg-red-600 hover:bg-red-700' : 'bg-primary hover:bg-primary-dark';

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Main Status Card */}
      <div className={`text-center p-8 rounded-2xl ${statusBg}`}>
        <ShieldIcon className={`w-20 h-20 mx-auto ${statusColor}`} />
        <h1 className="text-4xl font-bold mt-4 text-slate-100">
          {isProtectionOn ? 'You Are Protected' : 'You Are At Risk'}
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          {isProtectionOn
            ? 'CleanNet is actively blocking ads and trackers.'
            : 'Your connection is not fully protected.'}
        </p>
        <button
          onClick={() => setIsProtectionOn(prev => !prev)}
          className={`mt-6 w-full max-w-xs mx-auto text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 ${buttonColor}`}
        >
          {isProtectionOn ? 'Turn Off Protection' : 'Turn On Protection'}
        </button>
      </div>

      {/* Per-App Protection Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-200 mb-4">Per-App Protection</h2>
        <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
          {apps.map((app: AppInfo) => (
            <div key={app.id} className="flex items-center justify-between bg-slate-700/40 p-3 rounded-lg">
              <div className="flex items-center">
                <img src={app.icon} alt={app.name} className="w-10 h-10 mr-4 rounded-md" />
                <div>
                  <p className="font-semibold text-slate-200">{app.name}</p>
                  <p className="text-sm text-slate-400">{app.protected ? 'Protected' : 'Unprotected'}</p>
                </div>
              </div>
              {/* Custom styled toggle switch */}
              <label htmlFor={`toggle-${app.id}`} className="inline-flex relative items-center cursor-pointer">
                <input
                  type="checkbox"
                  id={`toggle-${app.id}`}
                  className="sr-only peer"
                  checked={app.protected}
                  onChange={() => toggleAppProtection(app.id)}
                />
                <div className="w-11 h-6 bg-slate-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary-dark peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Protection;