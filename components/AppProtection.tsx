// src/components/AppProtection.tsx
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { AppInfo } from '../types';

// A reusable toggle switch component
const ToggleSwitch = ({ isEnabled, onToggle }: { isEnabled: boolean, onToggle: () => void }) => (
  <button onClick={onToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isEnabled ? 'bg-indigo-600' : 'bg-gray-400 dark:bg-gray-600'}`}>
    <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ease-in-out ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
  </button>
);

const AppProtection = () => {
  const context = useContext(AppContext);

  if (!context) {
    return null; // or a loading indicator
  }

  const { apps, setApps } = context;

  const handleToggle = (appId: string) => {
    const newApps = apps.map(app =>
      app.id === appId ? { ...app, isProtected: !app.isProtected } : app
    );
    setApps(newApps);
  };

  return (
    <div className="animate-fade-in-up">
      <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-200">App Protection</h2>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md divide-y divide-slate-200 dark:divide-gray-700">
        {apps.map((app: AppInfo) => (
          <div key={app.id} className="p-4 flex justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl mr-4">{app.icon}</span>
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-300">{app.name}</p>
                 <p className={`text-sm ${app.isProtected ? 'text-green-500' : 'text-gray-500'}`}>
                  {app.isProtected ? 'Protected' : 'Unprotected'}
                </p>
              </div>
            </div>
            <ToggleSwitch isEnabled={app.isProtected} onToggle={() => handleToggle(app.id)} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppProtection;