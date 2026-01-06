import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, Button } from '../common';
import { Theme } from '@/src/constants/theme';
import { Notification } from '@/src/types';

interface NotificationItemProps {
  notification: Notification;
  onPress?: () => void;
  onFollowPress?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onPress,
  onFollowPress,
}) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'follow':
        return (
          <View style={[styles.iconBadge, { backgroundColor: Theme.colors.accent.blue }]}>
            <Ionicons name="people" size={16} color="#FFFFFF" />
          </View>
        );
      case 'like':
        return (
          <View style={[styles.iconBadge, { backgroundColor: Theme.colors.accent.red }]}>
            <Ionicons name="heart" size={16} color="#FFFFFF" />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.leftSection}>
        {getIcon()}
        <Avatar source={{ uri: notification.user.avatar }} size={48} />
      </View>

      <View style={styles.content}>
        <Text style={styles.message}>{notification.message}</Text>
        {notification.content && (
          <Text style={styles.contentText} numberOfLines={2}>
            {notification.content}
          </Text>
        )}
        {!notification.content && <Text style={styles.ellipsis}>...</Text>}
      </View>

      {notification.type === 'follow' && (
        <Button
          title="Follow"
          onPress={onFollowPress || (() => {})}
          variant="ghost"
          size="small"
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    gap: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.default,
  },
  leftSection: {
    position: 'relative',
  },
  iconBadge: {
    position: 'absolute',
    top: -4,
    left: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  content: {
    flex: 1,
    gap: Theme.spacing.xs,
  },
  message: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
  },
  contentText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  ellipsis: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
  },
});
