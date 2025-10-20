// src/components/ProtectionShield.tsx
import React from 'react';

// A simple card component for displaying stats - also moved here for co-location
export const StatCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex-1 text-center">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-slate-800 dark:text-slate-100">{value}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
    </div>
);

// The main shield icon component
export const ProtectionShield = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void; }) => {
    const shadowColor = isOn ? 'shadow-green-500/50' : 'shadow-red-500/50';
    const bgColor = isOn ? 'bg-green-500' : 'bg-red-500';
    const buttonText = isOn ? 'Protection is ON' : 'Protection is OFF';

    return (
        <div className="flex flex-col items-center gap-4 py-8">
            <div className={`relative w-32 h-32 flex items-center justify-center rounded-full transition-all duration-300 ${bgColor} shadow-2xl ${shadowColor}`}>
                <svg className="w-20 h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
                </svg>
            </div>
            <button 
                onClick={onToggle} 
                className={`px-6 py-2 rounded-full font-semibold text-white transition-transform duration-200 hover:scale-105 ${bgColor}`}
            >
                {buttonText}
            </button>
        </div>
    );
};