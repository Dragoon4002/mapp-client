import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api';

export interface LikeResponse {
  success: boolean;
  postId: string;
  userId: string;
  likesCount: number;
}

export interface LikedResponse {
  postId: string;
  userId: string;
  isLiked: boolean;
}

export const interactionService = {
  /**
   * Like a post
   */
  async likePost(postId: string, userId: string): Promise<LikeResponse> {
    return apiClient.post<LikeResponse>(API_ENDPOINTS.POST_LIKE(postId), {
      userId,
    });
  },

  /**
   * Unlike a post
   */
  async unlikePost(postId: string, userId: string): Promise<LikeResponse> {
    return apiClient.delete<LikeResponse>(
      API_ENDPOINTS.POST_LIKE(postId),
      { userId }
    );
  },

  /**
   * Check if user liked a post
   */
  async isPostLiked(postId: string, userId: string): Promise<LikedResponse> {
    return apiClient.get<LikedResponse>(
      API_ENDPOINTS.POST_LIKED(postId),
      { userId }
    );
  },
};
