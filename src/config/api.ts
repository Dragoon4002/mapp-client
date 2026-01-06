export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  // Feed
  FEED: '/api/feed',
  FEED_EXPLORE: '/api/feed/explore',

  // Posts
  POSTS: '/api/posts',
  POST_BY_ID: (id: string) => `/api/posts/${id}`,
  POST_COMMENTS: (id: string) => `/api/posts/${id}/comments`,
  POST_PARENTS: (id: string) => `/api/posts/${id}/parents`,
  POST_LIKE: (id: string) => `/api/posts/${id}/like`,
  POST_LIKED: (id: string) => `/api/posts/${id}/liked`,
  POST_ENGAGEMENT: (id: string) => `/api/posts/${id}/engagement`,

  // Users
  USERS: '/api/users',
  USER_BY_USERNAME: (username: string) => `/api/users/${username}`,
  USER_BY_ID: (id: string) => `/api/users/${id}`,
  USER_POSTS: (username: string) => `/api/users/${username}/posts`,
  USER_STATS: (username: string) => `/api/users/${username}/stats`,
};
