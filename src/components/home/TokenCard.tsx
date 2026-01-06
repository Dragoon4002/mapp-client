import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Avatar, Card } from '../common';
import { Theme } from '@/src/constants/theme';
import { Token } from '@/src/types';

interface TokenCardProps {
  token: Token;
  userAvatar?: string;
}

const { width } = Dimensions.get('window');

export const TokenCard: React.FC<TokenCardProps> = ({ token, userAvatar }) => {
  const isPnlPositive = parseFloat(token.pnl) > 0;

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.leftSection}>
          <Avatar source={{ uri: token.image }} size={48} />
          <View style={styles.tokenInfo}>
            <Text style={styles.tokenName}>{token.name}</Text>
            <Text style={styles.tokenSymbol}>{token.symbol}</Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.marketCap}>{token.marketCap}</Text>
          <Text style={styles.label}>Market Cap</Text>
        </View>
      </View>

      {/* Mini Chart Placeholder */}
      <View style={styles.chartContainer}>
        {userAvatar && (
          <View style={styles.chartOverlay}>
            <Avatar source={{ uri: userAvatar }} size={36} badge />
          </View>
        )}
        <View style={styles.chartPlaceholder} />
      </View>

      <View style={styles.footer}>
        <View style={styles.stat}>
          <Text style={styles.label}>Price</Text>
          <Text style={styles.value}>{token.price}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.label}>PnL</Text>
          <Text style={[styles.value, isPnlPositive ? styles.positive : styles.negative]}>
            {isPnlPositive ? '▲ ' : '▼ '}{token.pnl}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.label}>Holders</Text>
          <View style={styles.holdersContainer}>
            <View style={styles.holdersDot} />
            <Text style={styles.value}>{token.holders}</Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.lg,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  tokenInfo: {
    gap: Theme.spacing.xs,
  },
  tokenName: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  tokenSymbol: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: Theme.spacing.xs,
  },
  marketCap: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  label: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
  },
  chartContainer: {
    height: 120,
    marginBottom: Theme.spacing.lg,
    position: 'relative',
  },
  chartOverlay: {
    position: 'absolute',
    top: '40%',
    right: '15%',
    zIndex: 1,
  },
  chartPlaceholder: {
    height: '100%',
    backgroundColor: Theme.colors.surfaceDark,
    borderRadius: Theme.borderRadius.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    gap: Theme.spacing.xs,
  },
  value: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  positive: {
    color: Theme.colors.accent.green,
  },
  negative: {
    color: Theme.colors.accent.red,
  },
  holdersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  holdersDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.accent.blue,
  },
});
