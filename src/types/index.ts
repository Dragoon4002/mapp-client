export interface User {
  id: string;
  address: string;
  name: string;
  username: string;
  bio: string;
  avatar: string;
  followers: number;
  following: number;
  isFollowing: boolean;
  balance?: string;
}

export interface Post {
  id: string;
  text: string;
  creatorAddress: string;
  creatorName: string;
  createdAt: string;
  postType: 'TRADEABLE' | 'DEFAULT';
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked: boolean;
  parentId: string | null;
  rootId: string | null;
  replyCount: number;
  // Media support
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  // Token info for tradeable posts
  tokenSymbol?: string;
  tokenPrice?: string;
  tokenChange?: string;
}

export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: string;
  marketCap: string;
  holders: string;
  pnl: string;
  change24h: string;
  image: string;
  balance?: string;
  supply?: string;
}

export interface Activity {
  id: string;
  user: {
    username: string;
    avatar: string;
  };
  type: 'buy' | 'sell';
  amount: string;
  token: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment' | 'mention';
  user: {
    username: string;
    avatar: string;
  };
  message: string;
  timestamp: string;
  content?: string;
  read: boolean;
}

export interface PinnedApp {
  id: string;
  name: string;
  icon: string;
}

export interface WeeklyPick {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface ChartData {
  timestamp: number;
  value: number;
}

export type TabKey = 'home' | 'search' | 'trade' | 'notifications' | 'wallet';
