import { useState, useCallback } from 'react';
import { postService, interactionService, CreatePostData, CreateCommentData, Post, Comment } from '../services';

export const useCreatePost = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const createPost = useCallback(async (data: CreatePostData): Promise<Post | null> => {
    try {
      setLoading(true);
      setError(null);
      const post = await postService.createPost(data);
      return post;
    } catch (err) {
      setError(err as Error);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createPost,
    loading,
    error,
  };
};

export const usePostComments = (postId: string) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchComments = useCallback(async () => {
    if (!postId) return;

    try {
      setLoading(true);
      setError(null);
      const data = await postService.getComments(postId);
      setComments(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  const addComment = useCallback(async (data: CreateCommentData): Promise<Comment | null> => {
    try {
      setError(null);
      const comment = await postService.createComment(postId, data);
      setComments(prev => [...prev, comment]);
      return comment;
    } catch (err) {
      setError(err as Error);
      return null;
    }
  }, [postId]);

  return {
    comments,
    loading,
    error,
    fetchComments,
    addComment,
  };
};

export const usePostInteractions = (postId: string, userId: string) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const checkLiked = useCallback(async () => {
    if (!postId || !userId) return;

    try {
      const response = await interactionService.isPostLiked(postId, userId);
      setIsLiked(response.isLiked);
    } catch (err) {
      console.error('Error checking like status:', err);
    }
  }, [postId, userId]);

  const toggleLike = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = isLiked
        ? await interactionService.unlikePost(postId, userId)
        : await interactionService.likePost(postId, userId);

      setIsLiked(!isLiked);
      setLikesCount(response.likesCount);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [postId, userId, isLiked]);

  const getEngagement = useCallback(async () => {
    try {
      const stats = await postService.getEngagement(postId);
      setLikesCount(stats.likesCount);
    } catch (err) {
      console.error('Error fetching engagement:', err);
    }
  }, [postId]);

  return {
    isLiked,
    likesCount,
    loading,
    error,
    toggleLike,
    checkLiked,
    getEngagement,
  };
};
