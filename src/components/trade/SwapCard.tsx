import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Card } from '../common';
import { Theme } from '@/src/constants/theme';

interface SwapCardProps {
  value: string;
  onValueChange: (value: string) => void;
  tokenSymbol: string;
  tokenIcon?: string;
  balance: string;
  onTokenSelect: () => void;
}

export const SwapCard: React.FC<SwapCardProps> = ({
  value,
  onValueChange,
  tokenSymbol,
  tokenIcon,
  balance,
  onTokenSelect,
}) => {
  return (
    <Card style={styles.card}>
      <View style={styles.content}>
        <View style={styles.leftSection}>
          <Text style={styles.amount}>$</Text>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onValueChange}
            placeholder="0"
            placeholderTextColor={Theme.colors.text.secondary}
            keyboardType="numeric"
          />
          <Text style={styles.balance}>
            {balance} <Ionicons name="trending-up" size={12} color={Theme.colors.text.secondary} />
          </Text>
        </View>

        <TouchableOpacity style={styles.tokenButton} onPress={onTokenSelect} activeOpacity={0.7}>
          {tokenIcon && <Avatar source={{ uri: tokenIcon }} size={32} badge />}
          <Text style={styles.tokenSymbol}>{tokenSymbol}</Text>
          <Ionicons name="chevron-forward" size={16} color={Theme.colors.text.secondary} />
        </TouchableOpacity>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Theme.spacing.md,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  amount: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  input: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    padding: 0,
    margin: 0,
  },
  balance: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  tokenButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    backgroundColor: Theme.colors.surfaceLight,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
  },
  tokenSymbol: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
});
