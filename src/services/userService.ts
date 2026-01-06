import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api';
import { Post } from './feedService';

export interface User {
  id: string;
  username: string;
  address: string;
  createdAt: string;
  bio?: string;
  avatar?: string;
}

export interface UserStats {
  userId: string;
  username: string;
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  followersCount?: number;
  followingCount?: number;
}

export const userService = {
  /**
   * Get all users
   */
  async getAllUsers(): Promise<User[]> {
    return apiClient.get<User[]>(API_ENDPOINTS.USERS);
  },

  /**
   * Get user by username
   */
  async getUserByUsername(username: string): Promise<User> {
    return apiClient.get<User>(API_ENDPOINTS.USER_BY_USERNAME(username));
  },

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<User> {
    return apiClient.get<User>(API_ENDPOINTS.USER_BY_ID(userId));
  },

  /**
   * Get user's posts
   */
  async getUserPosts(username: string): Promise<Post[]> {
    return apiClient.get<Post[]>(API_ENDPOINTS.USER_POSTS(username));
  },

  /**
   * Get user statistics
   */
  async getUserStats(username: string): Promise<UserStats> {
    return apiClient.get<UserStats>(API_ENDPOINTS.USER_STATS(username));
  },
};
