import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../common';
import { Theme } from '@/src/constants/theme';

interface WalletHeaderProps {
  userAvatar: string;
  balance: string;
  onQRPress: () => void;
  onMessagePress: () => void;
  onDisconnect?: () => void;
}

export const WalletHeader: React.FC<WalletHeaderProps> = ({
  userAvatar,
  balance,
  onQRPress,
  onMessagePress,
  onDisconnect,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Avatar source={{ uri: userAvatar }} size={48} />
        <Text style={styles.title}>Wallet</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onQRPress} activeOpacity={0.7}>
            <Ionicons name="qr-code-outline" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onMessagePress} activeOpacity={0.7}>
            <Ionicons name="chatbubble-outline" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
          {onDisconnect && (
            <TouchableOpacity onPress={onDisconnect} activeOpacity={0.7}>
              <Ionicons name="log-out-outline" size={24} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Text style={styles.balance}>{balance}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.md,
    paddingBottom: Theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
    gap: Theme.spacing.md,
  },
  title: {
    fontSize: Theme.fontSize.xl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  balance: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
});
