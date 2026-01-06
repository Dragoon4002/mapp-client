import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FeedHeader } from '../components/home/FeedHeader';
import { TradeablePostCard, NormalPostCard } from '../components/post';
import { Theme } from '../constants/theme';
import { demoPosts_Trade, demoPosts_Talk } from '../data/demoData';
import { Post } from '../types';

export const HomeScreen = () => {
  const [activeTab, setActiveTab] = useState<'trade' | 'talk'>('trade');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Use demo data instead of API
  const posts = activeTab === 'trade' ? demoPosts_Trade : demoPosts_Talk;

  // Get thread for selected post (predecessors + post + children)
  const getThreadPosts = (postId: string): Post[] => {
    const allPosts = [...demoPosts_Trade, ...demoPosts_Talk];
    const post = allPosts.find((p) => p.id === postId);

    if (!post) return [];

    const thread: Post[] = [];

    // Get predecessors (walk up to root)
    const getPredecessors = (currentPost: Post): Post[] => {
      if (!currentPost.parentId) return [];

      const parent = allPosts.find((p) => p.id === currentPost.parentId);
      if (!parent) return [];

      return [...getPredecessors(parent), parent];
    };

    // Get children (direct replies)
    const getChildren = (parentId: string): Post[] => {
      return allPosts.filter((p) => p.parentId === parentId);
    };

    const predecessors = getPredecessors(post);
    const children = getChildren(post.id);

    return [...predecessors, post, ...children];
  };

  const handlePostPress = (post: Post) => {
    setSelectedPost(post);
  };

  const handleBackToFeed = () => {
    setSelectedPost(null);
  };

  // Render post card based on post type (for thread view)
  const renderThreadPostCard = (post: Post, isCurrentPost: boolean) => {
    // Use tradeable post card for TRADEABLE posts
    if (post.postType === 'TRADEABLE') {
      return (
        <View style={isCurrentPost ? styles.currentPostWrapper : undefined}>
          <TradeablePostCard
            post={{
              ...post,
              tokenSymbol: post.tokenSymbol || 'MNT',
              tokenPrice: post.tokenPrice || '$1.23',
              tokenChange: post.tokenChange || '+5.67%',
            }}
          />
          {isCurrentPost && (
            <View style={styles.currentBadge}>
              <Text style={styles.currentBadgeText}>Viewing</Text>
            </View>
          )}
        </View>
      );
    }

    // Use normal post card for DEFAULT posts
    return (
      <View style={isCurrentPost ? styles.currentPostWrapper : undefined}>
        <NormalPostCard post={post} />
        {isCurrentPost && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentBadgeText}>Viewing</Text>
          </View>
        )}
      </View>
    );
  };

  // Render thread view
  const renderThreadView = () => {
    if (!selectedPost) return null;

    const threadPosts = getThreadPosts(selectedPost.id);
    const currentIndex = threadPosts.findIndex((p) => p.id === selectedPost.id);

    return (
      <View style={styles.container}>
        {/* Thread Header */}
        <View style={styles.threadHeader}>
          <TouchableOpacity onPress={handleBackToFeed} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Theme.colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.threadTitle}>Thread</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {threadPosts.map((post, index) => {
            const isCurrentPost = index === currentIndex;
            const isPredecessor = index < currentIndex;
            const isChild = index > currentIndex;
            const hasMorePosts = index < threadPosts.length - 1;

            return (
              <View key={post.id}>
                {/* Connection line before post (for predecessors and current if has predecessors) */}
                {(isPredecessor || (isCurrentPost && currentIndex > 0)) && (
                  <View style={styles.threadLine} />
                )}

                {/* Thread post indicator */}
                {isChild && (
                  <View style={styles.replyIndicatorRow}>
                    <View style={styles.replyConnector} />
                    <Text style={styles.replyIndicator}>Reply</Text>
                  </View>
                )}

                {/* Post Card using appropriate component based on type */}
                {renderThreadPostCard(post, isCurrentPost)}

                {/* Connection line after post (if more posts below) */}
                {hasMorePosts && !isChild && (
                  <View style={styles.threadLineAfter} />
                )}
              </View>
            );
          })}

          {/* Add reply button */}
          <TouchableOpacity style={styles.replyButton}>
            <Ionicons name="chatbubble-outline" size={20} color={Theme.colors.text.primary} />
            <Text style={styles.replyButtonText}>Add your reply</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  };

  // Render feed view
  const renderFeedView = () => (
    <View style={styles.container}>
      <FeedHeader
        userAvatar="https://i.pravatar.cc/150?img=6"
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {posts.map((post) => {
          // Use appropriate post card based on post type
          if (activeTab === 'trade' || post.postType === 'TRADEABLE') {
            return (
              <TradeablePostCard
                key={post.id}
                post={{
                  ...post,
                  // Add mock token data for demo
                  tokenSymbol: 'MNT',
                  tokenPrice: '$1.23',
                  tokenChange: '+5.67%',
                }}
                onPress={() => handlePostPress(post)}
              />
            );
          }

          return (
            <NormalPostCard
              key={post.id}
              post={post}
              onPress={() => handlePostPress(post)}
            />
          );
        })}

        <View style={styles.endOfFeed}>
          <Text style={styles.endText}>You've reached the end</Text>
        </View>
      </ScrollView>
    </View>
  );

  return selectedPost ? renderThreadView() : renderFeedView();
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  endOfFeed: {
    padding: Theme.spacing.xxl,
    alignItems: 'center',
  },
  endText: {
    color: Theme.colors.text.secondary,
    fontSize: Theme.fontSize.sm,
  },
  // Thread view styles
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.default,
    gap: Theme.spacing.md,
  },
  backButton: {
    padding: Theme.spacing.xs,
  },
  threadTitle: {
    fontSize: Theme.fontSize.lg,
    fontWeight: Theme.fontWeight.bold,
    color: Theme.colors.text.primary,
  },
  threadLine: {
    width: 2,
    height: 16,
    backgroundColor: Theme.colors.border.default,
    marginLeft: Theme.spacing.md + 20, // Aligns with avatar center
  },
  threadLineAfter: {
    width: 2,
    height: 16,
    backgroundColor: Theme.colors.border.default,
    marginLeft: Theme.spacing.md + 20,
  },
  currentPostWrapper: {
    borderLeftWidth: 3,
    borderLeftColor: Theme.colors.accent.blue,
    backgroundColor: Theme.colors.surface,
  },
  currentBadge: {
    position: 'absolute',
    top: Theme.spacing.sm,
    right: Theme.spacing.md,
    backgroundColor: Theme.colors.accent.blue,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: Theme.borderRadius.sm,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  replyIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Theme.spacing.md,
    marginBottom: Theme.spacing.xs,
  },
  replyConnector: {
    width: 20,
    height: 2,
    backgroundColor: Theme.colors.border.default,
    marginRight: Theme.spacing.sm,
  },
  replyIndicator: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.accent.blue,
    fontWeight: Theme.fontWeight.medium,
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    padding: Theme.spacing.md,
    marginHorizontal: Theme.spacing.md,
    marginVertical: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border.default,
  },
  replyButtonText: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.secondary,
  },
});
