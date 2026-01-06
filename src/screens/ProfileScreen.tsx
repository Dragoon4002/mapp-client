import React from 'react';
import { View, ScrollView, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { Avatar } from '../components/common';
import { MenuItem } from '../components/profile/MenuItem';
import { Theme } from '../constants/theme';
import { useUser, useUserStats, useAllUsers } from '../hooks';
import { LoginButton, UserProfile } from '../components/auth';
import { useAuth } from '../contexts/AuthContext';

export const ProfileScreen = () => {
  const { isAuthenticated, isLoading, user: authUser } = useAuth();

  // For demo purposes, we'll use the first available user
  // In a real app, this would come from authentication
  const { users, loading: usersLoading } = useAllUsers();
  const currentUser = users.length > 0 ? users[0] : null;

  const { user, loading: userLoading } = useUser(
    currentUser?.username || '',
    false
  );

  const { stats, loading: statsLoading } = useUserStats(
    currentUser?.username || ''
  );

  const loading = usersLoading || userLoading || statsLoading || isLoading;

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.welcomeText}>Welcome to Mantle App</Text>
        <Text style={styles.subtext}>Sign in to get started</Text>
        <LoginButton style={styles.loginButton} />
      </View>
    );
  }

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={Theme.colors.accent.blue} />
      </View>
    );
  }

  if (!user || !currentUser) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>No user data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Auth User Profile */}
        <View style={styles.authSection}>
          <UserProfile />
        </View>

        {/* Profile Header */}
        <View style={styles.header}>
          <Avatar
            source={{ uri: user.avatar || `https://i.pravatar.cc/150?u=${user.address}` }}
            size={120}
          />
          <Text style={styles.username}>{authUser?.username || user.username}</Text>
          <Text style={styles.balance}>$0.00</Text>

          {/* User Stats */}
          {stats && (
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.totalPosts}</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.totalLikes}</Text>
                <Text style={styles.statLabel}>Likes</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{stats.totalComments}</Text>
                <Text style={styles.statLabel}>Comments</Text>
              </View>
            </View>
          )}

          {user.bio && (
            <Text style={styles.bio}>{user.bio}</Text>
          )}
        </View>

        {/* Menu Items */}
        <View style={styles.menu}>
          <MenuItem
            icon="people-outline"
            label="Invite friends"
            onPress={() => {}}
          />
          <MenuItem
            icon="person-outline"
            label="View profile"
            onPress={() => {}}
          />
          <MenuItem
            icon="color-palette-outline"
            label="Theme"
            onPress={() => {}}
          />
          <MenuItem
            icon="settings-outline"
            label="Settings"
            onPress={() => {}}
          />
          <MenuItem
            icon="chatbox-ellipses-outline"
            label="Give feedback"
            onPress={() => {}}
          />
        </View>

        {/* User Info Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            User ID: {user.id.substring(0, 8)}...
          </Text>
          <Text style={styles.footerText}>
            Joined: {new Date(user.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xxl,
    paddingHorizontal: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  username: {
    fontSize: Theme.fontSize.xxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  balance: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  bio: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: Theme.spacing.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.lg,
    marginTop: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.xl,
  },
  statItem: {
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  statValue: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  statLabel: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Theme.colors.border.default,
  },
  menu: {
    paddingTop: Theme.spacing.lg,
  },
  footer: {
    alignItems: 'center',
    padding: Theme.spacing.xl,
    gap: Theme.spacing.xs,
  },
  footerText: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.tertiary,
  },
  errorText: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
  },
  welcomeText: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.sm,
  },
  subtext: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.xl,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: Theme.spacing.md,
  },
  authSection: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.lg,
  },
});
