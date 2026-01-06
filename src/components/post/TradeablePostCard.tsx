import { Theme } from '@/src/constants/theme';
import { Post } from '@/src/types';
import { formatBlockTime, formatCount } from '@/src/utils/formatTime';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Video, ResizeMode } from 'expo-av';
import React, { useState, useRef } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Avatar } from '../common';
import { TokenBuyModal } from './TokenBuyModal';

interface TradeablePostCardProps {
  post: Post;
  onPress?: () => void;
  onProfilePress?: () => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_MEDIA_HEIGHT = SCREEN_HEIGHT * 0.7;

export const TradeablePostCard: React.FC<TradeablePostCardProps> = ({
  post,
  onPress,
  onProfilePress,
}) => {
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [mediaLoading, setMediaLoading] = useState(true);
  const [mediaAspectRatio, setMediaAspectRatio] = useState(16 / 9); // Default aspect ratio
  const videoRef = useRef<Video>(null);

  const handleBuyPress = () => {
    setShowBuyModal(true);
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
    <>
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

        {/* Footer: Comments, Token Value, Buy Button */}
        <View style={styles.footer}>
          <View style={styles.leftStats}>
            {/* Comments Count */}
            <View style={styles.statItem}>
              <Ionicons
                name="chatbubble-outline"
                size={18}
                color={Theme.colors.text.secondary}
              />
              <Text style={styles.statText}>{formatCount(post.commentsCount)}</Text>
            </View>

            {/* Token Value */}
            {post.tokenSymbol && post.tokenPrice && (
              <View style={styles.tokenValue}>
                <Text style={styles.tokenSymbolText}>
                  <AntDesign
                    name="dollar"
                    size={18}
                    color={styles.statText.color}
                  />
                </Text>
                <Text style={styles.statText}>{post.tokenPrice}</Text>
                {post.tokenChange && (
                  <Text
                    style={[
                      styles.tokenChangeText,
                      post.tokenChange.startsWith('-')
                        ? styles.negativeChange
                        : styles.positiveChange,
                    ]}
                  >
                    {post.tokenChange}
                  </Text>
                )}
              </View>
            )}
          </View>

          {/* Buy Button */}
          <TouchableOpacity style={styles.buyButton} onPress={handleBuyPress}>
            <Ionicons name="cart" size={18} color={styles.statText.color} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* Token Buy Modal */}
      <TokenBuyModal
        visible={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        tokenSymbol={post.tokenSymbol || 'TOKEN'}
        tokenPrice={post.tokenPrice || '$0.00'}
        tokenChange={post.tokenChange}
      />
    </>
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.lg,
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
  tokenValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  tokenSymbolText: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.bold,
  },
  tokenPriceText: {
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.medium,
  },
  tokenChangeText: {
    fontSize: Theme.fontSize.xs,
    fontWeight: Theme.fontWeight.medium,
  },
  positiveChange: {
    color: Theme.colors.accent.green,
  },
  negativeChange: {
    color: Theme.colors.accent.red,
  },
  buyButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyButtonText: {
    fontSize: Theme.fontSize.sm,
    fontWeight: Theme.fontWeight.semibold,
    color: Theme.colors.text.primary,
  },
});
