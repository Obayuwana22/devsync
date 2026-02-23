export interface HangoutEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  tags: string[];
  capacity: number;
  registeredCount: number;
  type: 'social' | 'workshop' | 'talk';
  imageGradient: string; // CSS class string for background
}

export interface NewsItem {
  title: string;
  url: string;
  source: string;
  snippet: string;
}

export interface TrendData {
  name: string;
  score: number;
  fill?: string;
}

export enum AppView {
  DISCOVERY = 'DISCOVERY',
  TICKETS = 'TICKETS',
  CREATE = 'CREATE',
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isStreaming?: boolean;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}