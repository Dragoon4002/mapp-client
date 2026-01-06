import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/contexts/AuthContext';
import { Theme } from '@/src/constants/theme';

interface WalletGuardProps {
  children: React.ReactNode;
  message?: string;
}

/**
 * WalletGuard - Protects screens that require authentication
 *
 * Usage:
 * <WalletGuard>
 *   <YourProtectedScreen />
 * </WalletGuard>
 */
export const WalletGuard: React.FC<WalletGuardProps> = ({
  children,
  message = 'Sign in to access this feature',
}) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <Ionicons name="lock-closed-outline" size={64} color={Theme.colors.text.secondary} />
        <Text style={styles.title}>Authentication Required</Text>
        <Text style={styles.message}>{message}</Text>

        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => router.replace('/sign-in' as any)}
        >
          <Ionicons name="log-in-outline" size={20} color={Theme.colors.text.primary} />
          <Text style={styles.signInButtonText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Theme.spacing.xl,
  },
  loadingText: {
    color: Theme.colors.text.secondary,
    fontSize: 14,
    marginTop: Theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
  },
  message: {
    fontSize: 14,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: Theme.spacing.xl,
    lineHeight: 20,
  },
  signInButton: {
    backgroundColor: Theme.colors.accent.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Theme.spacing.xl,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    gap: Theme.spacing.sm,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
});
