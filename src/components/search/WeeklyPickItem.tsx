import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from '../common';
import { Theme } from '@/src/constants/theme';
import { WeeklyPick } from '@/src/types';

interface WeeklyPickItemProps {
  pick: WeeklyPick;
  onGetPress?: () => void;
}

export const WeeklyPickItem: React.FC<WeeklyPickItemProps> = ({ pick, onGetPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>{pick.icon}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{pick.name}</Text>
        <Text style={styles.description} numberOfLines={1}>{pick.description}</Text>
      </View>

      <Button
        title="Get"
        onPress={onGetPress || (() => {})}
        variant="secondary"
        size="small"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 28,
  },
  info: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  name: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  description: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
});
