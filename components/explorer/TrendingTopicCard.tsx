import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, useColorScheme } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { TrendingTopic } from '@/src/data/explorerData';

interface TrendingTopicCardProps {
  topic: TrendingTopic;
  onPress: () => void;
}

export function TrendingTopicCard({ topic, onPress }: TrendingTopicCardProps) {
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
      <Image
        source={{ uri: topic.imageURL }}
        style={styles.image}
        defaultSource={require('@/assets/images/icon.png')}
      />
      <View style={styles.textContainer}>
        <ThemedText style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {topic.topicName}
        </ThemedText>
        <ThemedText style={[styles.description, { color: colors.subtext }]} numberOfLines={2}>
          {topic.description}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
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
});
