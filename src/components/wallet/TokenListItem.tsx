import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Avatar } from '../common';
import { Theme } from '@/src/constants/theme';
import { Token } from '@/src/types';

interface TokenListItemProps {
  token: Token;
  onPress?: () => void;
}

export const TokenListItem: React.FC<TokenListItemProps> = ({ token, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.leftSection}>
        <Avatar source={{ uri: token.image }} size={40} badge />
        <View style={styles.tokenInfo}>
          <Text style={styles.tokenName}>{token.name}</Text>
          <Text style={styles.tokenSupply}>{token.supply}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.balance}>${token.balance || '0.00'}</Text>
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
    flex: 1,
  },
  tokenInfo: {
    gap: Theme.spacing.xs,
  },
  tokenName: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  tokenSupply: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.secondary,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.medium,
    color: Theme.colors.text.primary,
  },
});
