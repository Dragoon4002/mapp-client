import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Avatar } from '../common';
import { Theme } from '@/src/constants/theme';

interface FeedHeaderProps {
  userAvatar: string;
  activeTab: 'trade' | 'talk';
  onTabChange: (tab: 'trade' | 'talk') => void;
}

export const FeedHeader: React.FC<FeedHeaderProps> = ({
  userAvatar,
  activeTab,
  onTabChange,
}) => {
  return (
    <View style={styles.container}>
      <Avatar source={{ uri: userAvatar }} size={48} />

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('trade')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, activeTab === 'trade' && styles.activeTabText]}>
            Trade
          </Text>
          {activeTab === 'trade' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => onTabChange('talk')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, activeTab === 'talk' && styles.activeTabText]}>
            Talk
          </Text>
          {activeTab === 'talk' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Spacer to maintain layout balance */}
      <View style={{ width: 48 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Theme.colors.background,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: Theme.spacing.xl,
  },
  tab: {
    paddingBottom: Theme.spacing.xs,
  },
  tabText: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.secondary,
  },
  activeTabText: {
    color: Theme.colors.text.primary,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Theme.colors.text.primary,
  },
});
