import { useState, useEffect, useCallback } from 'react';
import { userService, User, UserStats, Post } from '../services';

export const useUser = (usernameOrId: string, byId: boolean = false) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = byId
        ? await userService.getUserById(usernameOrId)
        : await userService.getUserByUsername(usernameOrId);
      setUser(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [usernameOrId, byId]);

  useEffect(() => {
    if (usernameOrId) {
      fetchUser();
    }
  }, [fetchUser, usernameOrId]);

  return {
    user,
    loading,
    error,
    refresh: fetchUser,
  };
};

export const useUserPosts = (username: string) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUserPosts(username);
      setPosts(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    if (username) {
      fetchPosts();
    }
  }, [fetchPosts, username]);

  return {
    posts,
    loading,
    error,
    refresh: fetchPosts,
  };
};

export const useUserStats = (username: string) => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getUserStats(username);
      setStats(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    if (username) {
      fetchStats();
    }
  }, [fetchStats, username]);

  return {
    stats,
    loading,
    error,
    refresh: fetchStats,
  };
};

export const useAllUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    refresh: fetchUsers,
  };
};
