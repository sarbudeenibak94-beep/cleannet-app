// src/constants.ts

import { DnsProvider, Blocklist, AppInfo } from './types';

export const DNS_PROVIDERS: DnsProvider[] = [
  { id: 'cleannet', name: 'CleanNet DNS', details: 'Blocks ads and trackers.' },
  { id: 'cloudflare', name: 'Cloudflare DNS', details: '1.1.1.1 for Families' },
  { id: 'google', name: 'Google DNS', details: 'Standard 8.8.8.8 DNS.' },
  { id: 'quad9', name: 'Quad9', details: 'Blocks malicious domains.' },
];

export const PREDEFINED_BLOCKLISTS: Blocklist[] = [
  { id: 1, name: 'Ad-blocking', description: 'Blocks most advertisements.', enabled: true, count: 120394 },
  { id: 2, name: 'Anti-tracking', description: 'Prevents online trackers.', enabled: true, count: 89341 },
  { id: 3, name: 'Malware protection', description: 'Blocks known malware sites.', enabled: false, count: 50291 },
  { id: 4, name: 'Social media filters', description: 'Blocks social media trackers.', enabled: false, count: 23456 },
];

export const SIMULATED_APPS: AppInfo[] = [
    { id: 'chrome', name: 'Chrome', icon: '🌐', isProtected: true },
    { id: 'spotify', name: 'Spotify', icon: '🎵', isProtected: true },
    { id: 'slack', name: 'Slack', icon: '💬', isProtected: true },
    { id: 'tiktok', name: 'TikTok', icon: '🕺', isProtected: false },
    { id: 'instagram', name: 'Instagram', icon: '📸', isProtected: true },
];