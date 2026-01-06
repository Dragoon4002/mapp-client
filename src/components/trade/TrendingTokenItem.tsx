import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../common';
import { Theme } from '@/src/constants/theme';
import { Token } from '@/src/types';

interface TrendingTokenItemProps {
  token: Token;
  onPress?: () => void;
}

export const TrendingTokenItem: React.FC<TrendingTokenItemProps> = ({ token, onPress }) => {
  const isPositive = parseFloat(token.change24h) > 0;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.leftSection}>
        <Avatar source={{ uri: token.image }} size={48} badge />
        <View style={styles.tokenInfo}>
          <Text style={styles.tokenName}>{token.name}</Text>
          <View style={styles.timeContainer}>
            <Ionicons name="time-outline" size={12} color={Theme.colors.text.secondary} />
            <Text style={styles.timeText}>1y</Text>
          </View>
        </View>
      </View>

      <View style={styles.rightSection}>
        <View style={styles.marketCapContainer}>
          <Ionicons name="stats-chart" size={14} color={Theme.colors.text.secondary} />
          <Text style={styles.marketCap}>{token.marketCap}</Text>
        </View>
        <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
          {isPositive ? '▲ ' : '▼ '}{token.change24h}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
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
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  timeText: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: Theme.spacing.xs,
  },
  marketCapContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  marketCap: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.medium,
    color: Theme.colors.text.primary,
  },
  change: {
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  positive: {
    color: Theme.colors.accent.green,
  },
  negative: {
    color: Theme.colors.accent.red,
  },
});
