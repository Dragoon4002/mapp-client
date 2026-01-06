import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '../config/api';
import { Post } from './feedService';

export interface CreatePostData {
  creatorName: string;
  creatorAddress: string;
  postType: 'NORMAL' | 'TRADEABLE';
  text: string;
  visibility: 'PUBLIC' | 'PRIVATE';
}

export interface Comment extends Post {
  parentPostId: string;
}

export interface CreateCommentData {
  creatorName: string;
  creatorAddress: string;
  text: string;
  visibility: 'PUBLIC' | 'PRIVATE';
}

export interface EngagementStats {
  postId: string;
  likesCount: number;
  commentsCount: number;
  sharesCount?: number;
}

export const postService = {
  /**
   * Create a new post
   */
  async createPost(data: CreatePostData): Promise<Post> {
    return apiClient.post<Post>(API_ENDPOINTS.POSTS, data);
  },

  /**
   * Get specific post by ID
   */
  async getPost(postId: string): Promise<Post> {
    return apiClient.get<Post>(API_ENDPOINTS.POST_BY_ID(postId));
  },

  /**
   * Get post comments
   */
  async getComments(postId: string): Promise<Comment[]> {
    return apiClient.get<Comment[]>(API_ENDPOINTS.POST_COMMENTS(postId));
  },

  /**
   * Create a comment on a post
   */
  async createComment(postId: string, data: CreateCommentData): Promise<Comment> {
    return apiClient.post<Comment>(API_ENDPOINTS.POST_COMMENTS(postId), data);
  },

  /**
   * Get parent chain of a post
   */
  async getParentChain(postId: string): Promise<Post[]> {
    return apiClient.get<Post[]>(API_ENDPOINTS.POST_PARENTS(postId));
  },

  /**
   * Get engagement stats for a post
   */
  async getEngagement(postId: string): Promise<EngagementStats> {
    return apiClient.get<EngagementStats>(API_ENDPOINTS.POST_ENGAGEMENT(postId));
  },
};
