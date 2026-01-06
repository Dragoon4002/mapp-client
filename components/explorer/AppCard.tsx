import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { App } from '@/src/data/explorerData';

interface AppCardProps {
  app: App;
  onPress: () => void;
}

export function AppCard({ app, onPress }: AppCardProps) {
  const colorScheme = useColorScheme();

  const colors = {
    cardBg: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
    border: colorScheme === 'dark' ? '#333' : '#e0e0e0',
    text: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
    subtext: colorScheme === 'dark' ? '#999' : '#666',
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.cardBg, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Image
          source={{ uri: app.imageURL }}
          style={styles.image}
          defaultSource={require('@/assets/images/icon.png')}
        />
        <View style={styles.textContainer}>
          <ThemedText style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {app.name}
          </ThemedText>
          <ThemedText style={[styles.description, { color: colors.subtext }]} numberOfLines={2}>
            {app.description}
          </ThemedText>
        </View>
      </View>
      <IconSymbol name="arrow.down.circle" size={24} color={Colors.primary} style={styles.icon} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  icon: {
    marginLeft: 8,
  },
});
