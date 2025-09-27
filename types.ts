export enum PostType {
  TRADE = 'Trade',
  GIVE_AWAY = 'Give Away',
  REQUEST = 'Request',
}

export interface Shift {
  date: string;
  time: string;
  location: string;
}

export interface User {
  id: number;
  name: string;
  pernr?: string;
  avatarUrl: string;
  isOnline: boolean;
  bio?: string;
}

export interface Message {
  sender: User;
  text: string;
  timestamp: string;
}

export interface Post {
  id: number;
  author: User;
  type: PostType;
  shift: Shift;
  message: string;
  createdAt: string;
  status: 'open' | 'claimed';
  claimedBy?: User;
  conversation?: Message[];
}