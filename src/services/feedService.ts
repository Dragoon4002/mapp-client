import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api';

export interface Post {
  id: string;
  creatorName: string;
  creatorAddress: string;
  postType: 'NORMAL' | 'TRADEABLE';
  text: string;
  visibility: 'PUBLIC' | 'PRIVATE';
  createdAt: string;
  likesCount?: number;
  commentsCount?: number;
  isLiked?: boolean;
}

export interface FeedResponse {
  posts: Post[];
  total: number;
  limit: number;
  offset: number;
}

export const feedService = {
  /**
   * Get global feed with pagination
   */
  async getFeed(limit: number = 20, offset: number = 0): Promise<FeedResponse> {
    return apiClient.get<FeedResponse>(API_ENDPOINTS.FEED, {
      limit: limit.toString(),
      offset: offset.toString(),
    });
  },

  /**
   * Get explore feed
   */
  async getExploreFeed(): Promise<FeedResponse> {
    return apiClient.get<FeedResponse>(API_ENDPOINTS.FEED_EXPLORE);
  },
};
