import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Video, ResizeMode } from 'expo-av';
import { Theme } from '@/src/constants/theme';
import { Post } from '@/src/types';
import { formatBlockTime, formatCount } from '@/src/utils/formatTime';
import { Avatar } from '../common';

interface NormalPostCardProps {
  post: Post;
  onPress?: () => void;
  onProfilePress?: () => void;
  onLikePress?: () => void;
  onCommentPress?: () => void;
  onRepostPress?: () => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_MEDIA_HEIGHT = SCREEN_HEIGHT * 0.7;

export const NormalPostCard: React.FC<NormalPostCardProps> = ({
  post,
  onPress,
  onProfilePress,
  onLikePress,
  onCommentPress,
  onRepostPress,
}) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [mediaLoading, setMediaLoading] = useState(true);
  const [mediaAspectRatio, setMediaAspectRatio] = useState(16 / 9); // Default aspect ratio
  const videoRef = useRef<Video>(null);

  const handleLike = () => {
    if (onLikePress) {
      onLikePress();
    }
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const handleImageLoadStart = () => {
    setMediaLoading(true);
  };

  const handleImageLoadEnd = () => {
    setMediaLoading(false);
  };

  // Calculate media dimensions maintaining aspect ratio
  const mediaWidth = SCREEN_WIDTH - Theme.spacing.md * 2;
  let mediaHeight = mediaWidth / mediaAspectRatio;
  if (mediaHeight > MAX_MEDIA_HEIGHT) {
    mediaHeight = MAX_MEDIA_HEIGHT;
  }

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Row 1: Profile Pic, Username, Time */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.profileSection} onPress={onProfilePress}>
          <Avatar
            source={{ uri: `https://i.pravatar.cc/150?u=${post.creatorAddress}` }}
            size={40}
          />
          <Text style={styles.username}>{post.creatorName}</Text>
        </TouchableOpacity>
        <Text style={styles.timestamp}>{formatBlockTime(post.createdAt)}</Text>
      </View>

      {/* Description Text */}
      <Text style={styles.description}>{post.text}</Text>

      {/* Media (if present) */}
      {post.mediaUrl && (
        <View style={[styles.mediaContainer, { height: mediaHeight }]}>
          {/* Loading Indicator */}
          {mediaLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={Theme.colors.accent.blue} />
            </View>
          )}

          {post.mediaType === 'video' ? (
            <Video
              ref={videoRef}
              source={{ uri: post.mediaUrl }}
              style={[styles.media, { height: mediaHeight }]}
              resizeMode={ResizeMode.CONTAIN}
              useNativeControls
              isLooping={false}
              onLoadStart={handleImageLoadStart}
              onLoad={() => setMediaLoading(false)}
              onError={() => setMediaLoading(false)}
            />
          ) : (
            <Image
              source={{ uri: post.mediaUrl }}
              style={[styles.media, { height: mediaHeight }]}
              contentFit="contain"
              transition={200}
              onLoadStart={handleImageLoadStart}
              onLoad={handleImageLoadEnd}
              onError={handleImageLoadEnd}
            />
          )}
        </View>
      )}

      {/* Footer: Comments, Reposts, Likes */}
      <View style={styles.footer}>
        {/* Comments */}
        <TouchableOpacity style={styles.statItem} onPress={onCommentPress}>
          <Ionicons
            name="chatbubble-outline"
            size={18}
            color={Theme.colors.text.secondary}
          />
          <Text style={styles.statText}>{formatCount(post.commentsCount)}</Text>
        </TouchableOpacity>

        {/* Reposts */}
        <TouchableOpacity style={styles.statItem} onPress={onRepostPress}>
          <Ionicons
            name="repeat-outline"
            size={20}
            color={Theme.colors.text.secondary}
          />
          <Text style={styles.statText}>{formatCount(post.sharesCount)}</Text>
        </TouchableOpacity>

        {/* Likes */}
        <TouchableOpacity style={styles.statItem} onPress={handleLike}>
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={18}
            color={isLiked ? Theme.colors.accent.red : Theme.colors.text.secondary}
          />
          <Text style={[styles.statText, isLiked && styles.likedText]}>
            {formatCount(likesCount)}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.background,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border.default,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
  },
  username: {
    fontSize: Theme.fontSize.md,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
  timestamp: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  description: {
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
    lineHeight: 22,
    marginBottom: Theme.spacing.md,
  },
  mediaContainer: {
    width: '100%',
    marginBottom: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: Theme.colors.surface,
    position: 'relative',
  },
  media: {
    width: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    zIndex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xl,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  statText: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
  },
  likedText: {
    color: Theme.colors.accent.red,
  },
});
