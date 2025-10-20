// App.tsx

import React, { useState, useEffect, useCallback } from 'react';
import BottomNav from './components/BottomNav';
import Protection from './components/Protection';
import Browser from './components/Browser';
import Stats from './components/Stats';
import Settings from './components/Settings';
import History from './components/History';
import Toast from './components/Toast';
import Welcome from './components/Welcome';
import { Tab, DnsProvider, Blocklist, HistoryEntry, StatsData } from './types';
import { DNS_PROVIDERS, PREDEFINED_BLOCKLISTS } from './constants';

// Since `types.ts` was not provided, the AppInfo type is defined here based on usage.
export interface AppInfo {
  id: string;
  name: string;
  icon: string; // Placeholder for icon component or path
  protection: boolean;
}

// Since `constants.ts` was not provided, the simulated apps list is defined here.
// YouTube and other popular apps have been added as requested.
const SIMULATED_APPS: AppInfo[] = [
    { id: 'chrome', name: 'Chrome', icon: '🌐', protection: true },
    { id: 'youtube', name: 'YouTube', icon: '📺', protection: true },
    { id: 'instagram', name: 'Instagram', icon: '📸', protection: true },
    { id: 'facebook', name: 'Facebook', icon: '👍', protection: true },
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', protection: true },
    { id: 'tiktok', name: 'TikTok', icon: '🎵', protection: false },
    { id: 'twitter', name: 'X (Twitter)', icon: '✖️', protection: false },
    { id: 'game', name: 'Clash of Clans', icon: '⚔️', protection: false },
];


type Theme = 'light' | 'dark';

const API_URL = 'https://cleannet-backend.onrender.com';

export interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  isProtectionOn: boolean;
  setIsProtectionOn: React.Dispatch<React.SetStateAction<boolean>>;
  dnsProvider: DnsProvider;
  setDnsProvider: React.Dispatch<React.SetStateAction<DnsProvider>>;
  blocklists: Blocklist[];
  setBlocklists: React.Dispatch<React.SetStateAction<Blocklist[]>>;
  customDomains: string[];
  setCustomDomains: React.Dispatch<React.SetStateAction<string[]>>;
  isIncognitoMode: boolean;
  setIsIncognitoMode: React.Dispatch<React.SetStateAction<boolean>>;
  handleBack: () => void;
  canGoBack: boolean;
  showToast: (message: string) => void;
  browsingHistory: HistoryEntry[];
  addToHistory: (url: string) => void;
  clearHistory: () => void;
  isDoHEnabled: boolean;
  setIsDoHEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  isDoTEnabled: boolean;
  setIsDoTEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  apps: AppInfo[];
  setApps: React.Dispatch<React.SetStateAction<AppInfo[]>>;
  stats: StatsData | null;
  refreshStats: () => void;
  activeTab: Tab;
  handleTabChange: (tab: Tab) => void;
}

export const AppContext = React.createContext<AppContextType>({
  theme: 'dark',
  toggleTheme: () => {},
  isProtectionOn: true,
  setIsProtectionOn: () => {},
  dnsProvider: DNS_PROVIDERS[0],
  setDnsProvider: () => {},
  blocklists: [],
  setBlocklists: () => {},
  customDomains: [],
  setCustomDomains: () => {},
  isIncognitoMode: false,
  setIsIncognitoMode: () => {},
  handleBack: () => {},
  canGoBack: false,
  showToast: () => {},
  browsingHistory: [],
  addToHistory: () => {},
  clearHistory: () => {},
  isDoHEnabled: false,
  setIsDoHEnabled: () => {},
  isDoTEnabled: false,
  setIsDoTEnabled: () => {},
  apps: [],
  setApps: () => {},
  stats: null,
  refreshStats: () => {},
  activeTab: Tab.Protection,
  handleTabChange: () => {},
});

function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Protection);
  const [navigationHistory, setNavigationHistory] = useState<Tab[]>([Tab.Protection]);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isIncognitoMode, setIsIncognitoMode] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [apps, setApps] = useState<AppInfo[]>(SIMULATED_APPS);
  const [isProtectionOn, setIsProtectionOn] = useState<boolean>(true);
  const [dnsProvider, setDnsProvider] = useState<DnsProvider>(DNS_PROVIDERS[0]);
  const [blocklists, setBlocklists] = useState<Blocklist[]>(PREDEFINED_BLOCKLISTS);
  const [customDomains, setCustomDomains] = useState<string[]>(['example-tracker.com']);
  const [browsingHistory, setBrowsingHistory] = useState<HistoryEntry[]>([]);
  const [isDoHEnabled, setIsDoHEnabled] = useState<boolean>(false);
  const [isDoTEnabled, setIsDoTEnabled] = useState<boolean>(false);
  const [stats, setStats] = useState<StatsData | null>(null);

  const fetchStats = useCallback(() => {
    fetch(`${API_URL}/stats`).then(res => res.json()).then(data => setStats(data))
      .catch(err => console.error("Failed to fetch stats:", err));
  }, []);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisitedCleanNet');
    if (!hasVisited) {
      setShowWelcome(true);
    }
    fetch(`${API_URL}/settings`).then(res => res.json()).then(data => {
        setIsProtectionOn(data.isProtectionOn); setDnsProvider(data.dnsProvider); setBlocklists(data.blocklists);
        setCustomDomains(data.customDomains); setIsDoHEnabled(data.isDoHEnabled); setIsDoTEnabled(data.isDoTEnabled);
      }).catch(err => console.error("Failed to fetch settings:", err));
    fetch(`${API_URL}/history`).then(res => res.json()).then(data => setBrowsingHistory(data))
      .catch(err => console.error("Failed to fetch history:", err));
    fetchStats();
  }, [fetchStats]);

  const handleDismissWelcome = () => {
    localStorage.setItem('hasVisitedCleanNet', 'true');
    setShowWelcome(false);
  };

  const updateBackendSettings = (newState: object) => {
    fetch(`${API_URL}/settings`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newState),
    }).catch(err => console.error("Failed to update settings:", err));
  };

  const setAndSyncProtection = (value: React.SetStateAction<boolean>) => { const newValue = typeof value === 'function' ? value(isProtectionOn) : value; setIsProtectionOn(newValue); updateBackendSettings({ isProtectionOn: newValue }); };
  const setAndSyncDnsProvider = (value: React.SetStateAction<DnsProvider>) => { const newValue = typeof value === 'function' ? value(dnsProvider) : value; setDnsProvider(newValue); updateBackendSettings({ dnsProvider: newValue }); };
  const setAndSyncBlocklists = (value: React.SetStateAction<Blocklist[]>) => { const newValue = typeof value === 'function' ? value(blocklists) : value; setBlocklists(newValue); updateBackendSettings({ blocklists: newValue }); };
  const setAndSyncCustomDomains = (value: React.SetStateAction<string[]>) => { const newValue = typeof value === 'function' ? value(customDomains) : value; setCustomDomains(newValue); updateBackendSettings({ customDomains: newValue }); };
  const setAndSyncDoH = (value: React.SetStateAction<boolean>) => { const newValue = typeof value === 'function' ? value(isDoHEnabled) : value; setIsDoHEnabled(newValue); updateBackendSettings({ isDoHEnabled: newValue }); };
  const setAndSyncDoT = (value: React.SetStateAction<boolean>) => { const newValue = typeof value === 'function' ? value(isDoTEnabled) : value; setIsDoTEnabled(newValue); updateBackendSettings({ isDoTEnabled: newValue }); };
  
  const setAndSyncApps = (value: React.SetStateAction<AppInfo[]>) => {
    const newValue = typeof value === 'function' ? value(apps) : value;
    setApps(newValue);
    console.log("Simulating update for apps:", newValue);
  };

  const addToHistory = (url: string) => {
    if (!url || (browsingHistory.length > 0 && browsingHistory[browsingHistory.length - 1].url === url)) return;
    fetch(`${API_URL}/history`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }),
    }).then(res => res.json()).then(newEntry => { setBrowsingHistory(prev => [...prev, newEntry].slice(-50));
    }).catch(err => console.error("Failed to add history:", err));
  };

  const clearHistory = () => {
    fetch(`${API_URL}/history`, { method: 'DELETE' }).then(() => { setBrowsingHistory([]);
    }).catch(err => console.error("Failed to clear history:", err));
  };

  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);
  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const showToast = (message: string, duration: number = 3000) => {
    setToastMessage(message); setTimeout(() => setToastMessage(''), duration);
  };

  const handleTabChange = (tab: Tab) => { if (tab === activeTab) return; setNavigationHistory(prev => [...prev, tab]); setActiveTab(tab); };
  
  const handleBack = () => {
    if (navigationHistory.length <= 1) return; const newHistory = [...navigationHistory]; newHistory.pop();
    const previousTab = newHistory[newHistory.length - 1]; setNavigationHistory(newHistory); setActiveTab(previousTab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Protection: return <Protection />;
      case Tab.Browser: return <Browser />;
      case Tab.Stats: return <Stats />;
      case Tab.History: return <History />;
      case Tab.Settings: return <Settings />;
      default: return <Protection />;
    }
  };

  const contextValue: AppContextType = {
    theme, toggleTheme, isProtectionOn, setIsProtectionOn: setAndSyncProtection, dnsProvider, setDnsProvider: setAndSyncDnsProvider,
    blocklists, setBlocklists: setAndSyncBlocklists, customDomains, setCustomDomains: setAndSyncCustomDomains, isIncognitoMode,
    setIsIncognitoMode, handleBack, canGoBack: navigationHistory.length > 1, showToast, browsingHistory, addToHistory,
    clearHistory, isDoHEnabled, setIsDoHEnabled: setAndSyncDoH, isDoTEnabled, setIsDoTEnabled: setAndSyncDoT, 
    apps, setApps: setAndSyncApps,
    stats,
    refreshStats: fetchStats,
    activeTab,
    handleTabChange,
  };

  const isBrowserActive = activeTab === Tab.Browser;
  const mainPadding = isBrowserActive ? '' : 'p-4 sm:p-6';
  const containerClasses = isBrowserActive
    ? 'flex flex-col flex-grow w-full'
    : 'max-w-4xl w-full mx-auto flex flex-col flex-grow';

  // --- FIX IS HERE ---
  // This line is now corrected. `overflow-y-auto` and `pb-24` are applied to ALL tabs.
  const mainClasses = `flex-grow min-h-0 ${mainPadding} overflow-y-auto pb-24 ${isBrowserActive ? 'flex flex-col' : ''}`;

  return (
    <AppContext.Provider value={contextValue}>
      <div className="text-gray-800 dark:text-gray-200 h-screen font-sans flex flex-col">
        {showWelcome && <Welcome onDismiss={handleDismissWelcome} />}
        
        <div className={`${containerClasses} ${showWelcome ? 'blur-sm' : ''}`}>
          <main className={mainClasses}>
            {renderContent()}
          </main>
          
          <BottomNav />
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default App;