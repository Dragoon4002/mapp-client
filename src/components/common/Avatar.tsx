import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Theme } from '@/src/constants/theme';

interface AvatarProps {
  source: string | { uri: string };
  size?: number;
  badge?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({ source, size = 40, badge }) => {
  const imageSource = typeof source === 'string' ? { uri: source } : source;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image
        source={imageSource}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
      {badge && <View style={styles.badge} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: Theme.colors.surfaceLight,
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Theme.colors.accent.blue,
    borderWidth: 2,
    borderColor: Theme.colors.background,
  },
});
