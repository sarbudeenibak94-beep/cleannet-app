// src/components/Settings.tsx

import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Blocklist, DnsProvider } from '../types';

// SettingsSection and ToggleSwitch components remain the same...
const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="bg-slate-800/50 rounded-lg p-6">
      <h2 className="text-xl font-bold text-slate-200 mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
  
const ToggleSwitch = ({ label, enabled, onToggle, description }: { label: string; enabled: boolean; onToggle: () => void; description?: string }) => (
<div className="flex justify-between items-center">
    <div>
    <label className="font-semibold text-slate-200">{label}</label>
    {description && <p className="text-sm text-slate-400">{description}</p>}
    </div>
    <label htmlFor={`toggle-${label}`} className="inline-flex relative items-center cursor-pointer">
    <input type="checkbox" id={`toggle-${label}`} className="sr-only peer" checked={enabled} onChange={onToggle} />
    <div className="w-11 h-6 bg-slate-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-primary-dark peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
</div>
);

// New component for empty state messages
const EmptyState = ({ message }: { message: string }) => (
    <div className="text-center py-4 px-2 bg-slate-700/30 rounded-lg">
        <p className="text-slate-400 text-sm">{message}</p>
    </div>
);


const Settings = () => {
  const context = useContext(AppContext);
  const [newDomain, setNewDomain] = useState('');

  if (!context) return null;

  const {
    dnsProvider, setDnsProvider, blocklists, setBlocklists,
    customDomains, setCustomDomains, showToast,
    isDoHEnabled, setIsDoHEnabled, isDoTEnabled, setIsDoTEnabled,
    clearHistory, theme, toggleTheme, browsingHistory
  } = context;

  const handleAddDomain = () => {
    if (newDomain && !customDomains.includes(newDomain)) {
      setCustomDomains([...customDomains, newDomain]);
      showToast(`Added ${newDomain} to blocklist`);
      setNewDomain('');
    } else {
      showToast('Invalid or duplicate domain.',);
    }
  };

  const handleRemoveDomain = (domainToRemove: string) => {
    setCustomDomains(customDomains.filter(d => d !== domainToRemove));
    showToast(`Removed ${domainToRemove} from blocklist`);
  };

  return (
    <div className="animate-fade-in-up space-y-6">
      <h1 className="text-3xl font-bold text-slate-100">Settings</h1>

      <SettingsSection title="Appearance">
        <ToggleSwitch label="Dark Mode" enabled={theme === 'dark'} onToggle={toggleTheme} />
      </SettingsSection>

      <SettingsSection title="DNS Provider">
        <select
          value={dnsProvider.id}
          onChange={(e) => {
            const selectedProvider = context.dnsProvider; // Placeholder
            if (selectedProvider) setDnsProvider(selectedProvider);
          }}
          className="w-full p-3 bg-slate-700 text-slate-200 rounded-md border border-slate-600 focus:ring-2 focus:ring-primary focus:outline-none"
        >
          <option value={dnsProvider.id}>{dnsProvider.name}</option>
        </select>
        <p className="text-sm text-slate-400">{dnsProvider.details}</p>
      </SettingsSection>
      
      <SettingsSection title="Privacy Protocols">
        <ToggleSwitch label="DNS over HTTPS (DoH)" enabled={isDoHEnabled} onToggle={() => setIsDoHEnabled(!isDoHEnabled)} />
        <ToggleSwitch label="DNS over TLS (DoT)" enabled={isDoTEnabled} onToggle={() => setIsDoTEnabled(!isDoTEnabled)} />
      </SettingsSection>

      <SettingsSection title="Blocklists">
        {blocklists.map(list => (
          <React.Fragment key={list.id}>
            <ToggleSwitch
              label={list.name}
              description={`${list.count.toLocaleString()} entries`}
              enabled={list.enabled}
              onToggle={() => {
                const newBlocklists = blocklists.map(l => l.id === list.id ? { ...l, enabled: !l.enabled } : l);
                setBlocklists(newBlocklists);
              }}
            />
          </React.Fragment>
        ))}
      </SettingsSection>

      <SettingsSection title="Custom Domain Blocking">
        <div className="flex gap-2">
          <input
            type="text"
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="e.g., tracking.example.com"
            className="flex-grow p-3 bg-slate-700 text-slate-200 rounded-md border border-slate-600 focus:ring-2 focus:ring-primary focus:outline-none"
          />
          <button onClick={handleAddDomain} className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-md transition">Add</button>
        </div>
        <div className="space-y-2 mt-4">
          {/* Implement Empty State Here */}
          {customDomains.length > 0 ? (
            customDomains.map(domain => (
              <div key={domain} className="flex justify-between items-center bg-slate-700/50 p-2 rounded-md">
                <p className="text-slate-300">{domain}</p>
                <button onClick={() => handleRemoveDomain(domain)} className="text-red-400 hover:text-red-500 font-semibold text-sm">Remove</button>
              </div>
            ))
          ) : (
            <EmptyState message="No custom domains added." />
          )}
        </div>
      </SettingsSection>
      
      <SettingsSection title="History">
          {browsingHistory.length > 0 ? (
            <button onClick={()=>{clearHistory(); showToast('Browsing history cleared!')}} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-md transition">
                Clear Browsing History
            </button>
          ) : (
            <EmptyState message="Your browsing history is empty." />
          )}
      </SettingsSection>
    </div>
  );
};

export default Settings;