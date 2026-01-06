import { useState, useEffect, useCallback } from 'react';
import { feedService, FeedResponse, Post } from '../services';

export const useFeed = (limit: number = 20) => {
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const fetchFeed = useCallback(async (reset: boolean = false) => {
    try {
      setLoading(true);
      setError(null);

      const currentOffset = reset ? 0 : offset;
      const response: FeedResponse = await feedService.getFeed(limit, currentOffset);

      setData(prev => reset ? response.posts : [...prev, ...response.posts]);
      setOffset(currentOffset + response.posts.length);
      setHasMore(response.posts.length === limit);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [limit, offset]);

  const refresh = useCallback(() => {
    setOffset(0);
    return fetchFeed(true);
  }, [fetchFeed]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      return fetchFeed(false);
    }
  }, [fetchFeed, loading, hasMore]);

  useEffect(() => {
    fetchFeed(true);
  }, []);

  return {
    posts: data,
    loading,
    error,
    hasMore,
    refresh,
    loadMore,
  };
};

export const useExploreFeed = () => {
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchExploreFeed = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await feedService.getExploreFeed();
      setData(response.posts);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExploreFeed();
  }, [fetchExploreFeed]);

  return {
    posts: data,
    loading,
    error,
    refresh: fetchExploreFeed,
  };
};
