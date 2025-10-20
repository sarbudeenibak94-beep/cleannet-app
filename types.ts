// src/types.ts

export enum Tab {
  Protection = 'Protection',
  Browser = 'Browser',
  Stats = 'Stats',
  History = 'History',
  Settings = 'Settings',
}

export interface DnsProvider {
  id: string;
  name: string;
  details: string;
}

export interface Blocklist {
  id: number;
  name: string;
  description: string;
  enabled: boolean;
  count: number;
}

export interface HistoryEntry {
  id: number;
  url: string;
  timestamp: string;
}

export interface AppInfo {
  id: string;
  name: string;
  icon: string; // Emoji or path to an icon
  isProtected: boolean;
}

export interface StatsData {
  totalQueries: number;
  queriesBlocked: number;
  trackersBlocked: number;
  malwareBlocked: number;
  percentageBlocked: number;
  queriesToday: {
    name: string;
    queries: number;
    blocked: number;
  }[];
}