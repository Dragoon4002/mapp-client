import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../common';
import { Theme } from '@/src/constants/theme';
import { Activity } from '@/src/types';

interface ActivityFeedItemProps {
  activity: Activity;
  onPress?: () => void;
}

export const ActivityFeedItem: React.FC<ActivityFeedItemProps> = ({ activity, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.leftSection}>
          <Avatar source={{ uri: activity.user.avatar }} size={40} />
          <View style={styles.activityInfo}>
            <Text style={styles.activityText}>
              <Text style={styles.username}>{activity.user.username}</Text>
              <Text style={styles.action}> {activity.type === 'buy' ? 'bought' : 'sold'} </Text>
              <Text style={styles.amount}>{activity.amount}</Text>
              {' '}
              <Text style={styles.token}>of {activity.token}</Text>
            </Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.timestamp}>{activity.timestamp}</Text>
          <Ionicons name="ellipsis-horizontal" size={20} color={Theme.colors.text.secondary} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
    flex: 1,
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
    lineHeight: 20,
  },
  username: {
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  action: {
    color: Theme.colors.text.primary,
  },
  amount: {
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  token: {
    color: Theme.colors.text.primary,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: Theme.spacing.xs,
  },
  timestamp: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
});
