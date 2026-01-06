import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Theme } from '../constants/theme';
import { useAuth } from '../contexts/AuthContext';
import { ACTIVE_CHAIN } from '../config/wagmi';

interface TokenBalance {
  symbol: string;
  name: string;
  balance: string;
  address: string;
  decimals: number;
}

export const WalletScreen = () => {
  const { user, signOut, getPrivateKey, getNativeBalance, getTokenBalances } = useAuth();

  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [privateKey, setPrivateKey] = useState<string | null>(null);
  const [nativeBalance, setNativeBalance] = useState('0');
  const [tokenBalances, setTokenBalances] = useState<TokenBalance[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBalances = async () => {
    try {
      const [native, tokens] = await Promise.all([
        getNativeBalance(),
        getTokenBalances(),
      ]);
      setNativeBalance(native);
      setTokenBalances(tokens);
    } catch (error) {
      console.error('Failed to fetch balances:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBalances();
    // Refresh every 30 seconds
    const interval = setInterval(fetchBalances, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleShowPrivateKey = async () => {
    if (showPrivateKey) {
      setShowPrivateKey(false);
      return;
    }

    Alert.alert(
      'Warning',
      'Never share your private key with anyone. Anyone with your private key can access your funds.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Show',
          style: 'destructive',
          onPress: async () => {
            const pk = await getPrivateKey();
            setPrivateKey(pk);
            setShowPrivateKey(true);
          },
        },
      ]
    );
  };

  const copyToClipboard = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Copied', `${label} copied to clipboard`);
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 10)}...${address.slice(-8)}`;
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBalances();
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Please sign in to view your wallet</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Theme.colors.accent.blue} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wallet</Text>
        <TouchableOpacity onPress={signOut} style={styles.signOutButton}>
          <Ionicons name="log-out-outline" size={22} color={Theme.colors.accent.red} />
        </TouchableOpacity>
      </View>

      {/* Network Badge */}
      <View style={styles.networkBadge}>
        <View style={styles.networkDot} />
        <Text style={styles.networkText}>{ACTIVE_CHAIN.name}</Text>
      </View>

      {/* User Info */}
      <View style={styles.userSection}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={64} color={Theme.colors.accent.blue} />
        </View>
        <Text style={styles.username}>@{user.username}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      {/* Public Key */}
      <View style={styles.keySection}>
        <View style={styles.keyHeader}>
          <Text style={styles.keyLabel}>Public Key (Address)</Text>
          <TouchableOpacity onPress={() => copyToClipboard(user.publicKey, 'Public key')}>
            <Ionicons name="copy-outline" size={20} color={Theme.colors.accent.blue} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.keyBox}
          onPress={() => copyToClipboard(user.publicKey, 'Public key')}
        >
          <Text style={styles.keyText}>{truncateAddress(user.publicKey)}</Text>
        </TouchableOpacity>
        <Text style={styles.keyFullText}>{user.publicKey}</Text>
      </View>

      {/* Private Key */}
      <View style={styles.keySection}>
        <View style={styles.keyHeader}>
          <Text style={styles.keyLabel}>Private Key</Text>
          <TouchableOpacity onPress={handleShowPrivateKey}>
            <Ionicons
              name={showPrivateKey ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={Theme.colors.accent.blue}
            />
          </TouchableOpacity>
        </View>
        <View style={[styles.keyBox, styles.privateKeyBox]}>
          {showPrivateKey && privateKey ? (
            <TouchableOpacity
              style={styles.privateKeyContent}
              onPress={() => copyToClipboard(privateKey, 'Private key')}
            >
              <Text style={[styles.keyText, styles.privateKeyText]} numberOfLines={2}>
                {privateKey}
              </Text>
              <Ionicons name="copy-outline" size={16} color={Theme.colors.text.tertiary} />
            </TouchableOpacity>
          ) : (
            <View style={styles.hiddenKey}>
              <Text style={styles.hiddenKeyText}>••••••••••••••••••••••••</Text>
              <Text style={styles.hiddenKeyHint}>Tap eye icon to reveal</Text>
            </View>
          )}
        </View>
        <Text style={styles.warningText}>
          <Ionicons name="warning" size={12} color={Theme.colors.accent.orange} /> Never share your private key
        </Text>
      </View>

      {/* Native Balance */}
      <View style={styles.balanceSection}>
        <Text style={styles.sectionTitle}>Native Balance</Text>
        {loading ? (
          <ActivityIndicator size="small" color={Theme.colors.accent.blue} />
        ) : (
          <View style={styles.nativeBalanceCard}>
            <View style={styles.tokenIcon}>
              <Text style={styles.tokenIconText}>MNT</Text>
            </View>
            <View style={styles.tokenInfo}>
              <Text style={styles.tokenName}>Mantle</Text>
              <Text style={styles.tokenSymbol}>MNT</Text>
            </View>
            <Text style={styles.tokenBalance}>{nativeBalance} MNT</Text>
          </View>
        )}
      </View>

      {/* Token Balances */}
      <View style={styles.balanceSection}>
        <Text style={styles.sectionTitle}>Token Balances</Text>
        {loading ? (
          <ActivityIndicator size="small" color={Theme.colors.accent.blue} />
        ) : tokenBalances.length > 0 ? (
          tokenBalances.map((token) => (
            <View key={token.address} style={styles.tokenCard}>
              <View style={styles.tokenIcon}>
                <Text style={styles.tokenIconText}>{token.symbol.slice(0, 2)}</Text>
              </View>
              <View style={styles.tokenInfo}>
                <Text style={styles.tokenName}>{token.name}</Text>
                <Text style={styles.tokenSymbol}>{token.symbol}</Text>
              </View>
              <Text style={styles.tokenBalance}>
                {token.balance} {token.symbol}
              </Text>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="wallet-outline" size={32} color={Theme.colors.text.tertiary} />
            <Text style={styles.emptyText}>No token balances found</Text>
          </View>
        )}
      </View>

      {/* Explorer Link */}
      <TouchableOpacity style={styles.explorerLink}>
        <Ionicons name="open-outline" size={18} color={Theme.colors.accent.blue} />
        <Text style={styles.explorerText}>View on {ACTIVE_CHAIN.name} Explorer</Text>
      </TouchableOpacity>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.xl,
    paddingBottom: Theme.spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  signOutButton: {
    padding: Theme.spacing.sm,
  },
  networkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.full,
    gap: Theme.spacing.xs,
  },
  networkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.accent.green,
  },
  networkText: {
    fontSize: 12,
    color: Theme.colors.text.secondary,
    fontWeight: '500',
  },
  userSection: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.lg,
  },
  avatarContainer: {
    marginBottom: Theme.spacing.sm,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  email: {
    fontSize: 14,
    color: Theme.colors.text.secondary,
    marginTop: Theme.spacing.xs,
  },
  keySection: {
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
  },
  keyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  keyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  keyBox: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.default,
  },
  privateKeyBox: {
    minHeight: 60,
  },
  keyText: {
    fontSize: 14,
    color: Theme.colors.text.primary,
    fontFamily: 'monospace',
  },
  keyFullText: {
    fontSize: 11,
    color: Theme.colors.text.tertiary,
    fontFamily: 'monospace',
    marginTop: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.xs,
  },
  privateKeyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  privateKeyText: {
    flex: 1,
    fontSize: 12,
  },
  hiddenKey: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  hiddenKeyText: {
    fontSize: 16,
    color: Theme.colors.text.tertiary,
    letterSpacing: 2,
  },
  hiddenKeyHint: {
    fontSize: 11,
    color: Theme.colors.text.tertiary,
    marginTop: Theme.spacing.xs,
  },
  warningText: {
    fontSize: 11,
    color: Theme.colors.accent.orange,
    marginTop: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.xs,
  },
  balanceSection: {
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.md,
  },
  nativeBalanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.accent.blue,
  },
  tokenCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border.default,
  },
  tokenIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.surfaceDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  tokenIconText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Theme.colors.accent.blue,
  },
  tokenInfo: {
    flex: 1,
  },
  tokenName: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  tokenSymbol: {
    fontSize: 12,
    color: Theme.colors.text.secondary,
  },
  tokenBalance: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xl,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.text.tertiary,
    marginTop: Theme.spacing.sm,
  },
  explorerLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    paddingVertical: Theme.spacing.md,
    marginHorizontal: Theme.spacing.lg,
  },
  explorerText: {
    fontSize: 14,
    color: Theme.colors.accent.blue,
  },
  bottomPadding: {
    height: 100,
  },
  errorText: {
    fontSize: 16,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: Theme.spacing.xxl,
  },
});
