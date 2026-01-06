import React from 'react';
import { StyleSheet, TouchableOpacity, View, useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';

interface CategoryCardProps {
  name: string;
  icon?: string;
  onPress: () => void;
}

export function CategoryCard({ name, icon, onPress }: CategoryCardProps) {
  const colorScheme = useColorScheme();

  const colors = {
    cardBg: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
    border: colorScheme === 'dark' ? '#333' : '#e0e0e0',
    text: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.cardBg, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        {icon && <IconSymbol name={icon as any} size={32} color={Colors.primary} />}
        <ThemedText style={[styles.name, { color: colors.text }]}>{name}</ThemedText>
      </View>
      <IconSymbol name="chevron.right" size={20} color="#999" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
});
