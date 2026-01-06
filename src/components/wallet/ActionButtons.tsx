import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '@/src/constants/theme';

interface ActionButton {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}

interface ActionButtonsProps {
  onBuy: () => void;
  onTrade: () => void;
  onSend: () => void;
  onRequest: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onBuy, onTrade, onSend, onRequest }) => {
  const buttons: ActionButton[] = [
    { icon: 'arrow-down', label: 'Buy', onPress: onBuy },
    { icon: 'swap-horizontal', label: 'Trade', onPress: onTrade },
    { icon: 'arrow-forward', label: 'Send', onPress: onSend },
    { icon: 'person-add-outline', label: 'Request', onPress: onRequest },
  ];

  return (
    <View style={styles.container}>
      {buttons.map((button, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={button.onPress}
          activeOpacity={0.7}
        >
          <View style={styles.iconContainer}>
            <Ionicons name={button.icon} size={20} color={Theme.colors.text.primary} />
          </View>
          <Text style={styles.label}>{button.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
  },
  button: {
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
});
