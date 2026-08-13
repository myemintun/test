export type NavTab = 'products' | 'community' | 'markets' | 'brokers';

export interface MarketItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePercent: number; // positive or negative
  changeType: 'up' | 'down' | 'flat';
  category: 'index' | 'crypto' | 'forex' | 'bonds' | 'commodity';
  high: string;
  low: string;
  volume: string;
  sparkline: number[];
}

export interface CommunityIdea {
  id: string;
  author: string;
  avatarUrl: string;
  authorBadge?: string;
  symbol: string;
  direction?: 'Long' | 'Short';
  title: string;
  summary: string;
  fullText: string;
  date: string;
  isEditorsPick: boolean;
  likesCount: number;
  commentsCount: number;
  timeAgo: string;
}

export interface StoryItem {
  id: string;
  timeAgo: string;
  title: string;
  summary: string;
  source: string;
  category: string;
  readTime: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface SpaceStory {
  title: string;
  subtitle: string;
  astronautName: string;
  astronautRole: string;
  description: string;
  missionDetails: string[];
  imageUrl: string;
  videoPoster: string;
}
