import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Theme } from '@/src/constants/theme';
import { PinnedApp as PinnedAppType } from '@/src/types';

interface PinnedAppProps {
  app: PinnedAppType;
  onPress?: () => void;
}

export const PinnedApp: React.FC<PinnedAppProps> = ({ app, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>{app.icon}</Text>
      </View>
      <Text style={styles.name}>{app.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: Theme.borderRadius.lg,
    backgroundColor: Theme.colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 32,
  },
  name: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
});
