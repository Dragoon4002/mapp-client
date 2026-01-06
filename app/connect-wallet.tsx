import { Theme } from '@/src/constants/theme';
import { useAuth } from '@/src/contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function ConnectWalletScreen() {
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/(tabs)' as any);
    }
  }, [isAuthenticated, isLoading]);

  const handleSignIn = () => {
    router.push('/sign-in' as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="wallet" size={64} color={Theme.colors.accent.blue} />
          <Text style={styles.title}>Welcome to Mantle App</Text>
          <Text style={styles.subtitle}>
            Sign in with your email to access trading and all features on Mantle Network
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.feature}>
            <Ionicons name="swap-horizontal" size={24} color={Theme.colors.accent.blue} />
            <Text style={styles.featureText}>Swap tokens across DEXs</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="trending-up" size={24} color={Theme.colors.accent.blue} />
            <Text style={styles.featureText}>Track your portfolio</Text>
          </View>
          <View style={styles.feature}>
            <Ionicons name="shield-checkmark" size={24} color={Theme.colors.accent.blue} />
            <Text style={styles.featureText}>Secure and decentralized</Text>
          </View>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity
          style={styles.signInButton}
          onPress={handleSignIn}
        >
          <Ionicons name="mail-outline" size={20} color={Theme.colors.text.primary} />
          <Text style={styles.signInButtonText}>Sign In with Email</Text>
        </TouchableOpacity>

        {/* Info Note */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color={Theme.colors.text.secondary} />
          <Text style={styles.infoText}>
            A wallet will be automatically generated for you on the Mantle Network.
            Your keys are securely stored on your device.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 0,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: Theme.spacing.lg,
  },
  features: {
    marginBottom: Theme.spacing.xxl,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
  },
  featureText: {
    fontSize: 16,
    color: Theme.colors.text.primary,
    marginLeft: Theme.spacing.md,
  },
  signInButton: {
    backgroundColor: Theme.colors.button.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.sm,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    marginBottom: Theme.spacing.lg,
    gap: Theme.spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: Theme.colors.text.secondary,
    lineHeight: 18,
  },
});
