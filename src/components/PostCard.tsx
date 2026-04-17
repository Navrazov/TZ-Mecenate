import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Avatar } from './Avatar';
import { Counter } from './Counter';
import { PaidLock } from './PaidLock';
import { useLikeToggle } from '../hooks/useLikeToggle';
import type { Post } from '../api/types';
import { colors, radii, shadows, spacing, typography } from '../theme';

const MAX_PREVIEW_LINES = 3;

interface PostCardProps {
  post: Post;
}

export const PostCard = React.memo(function PostCard({ post }: PostCardProps) {
  const isPaid = post.tier === 'paid';
  const likeMutation = useLikeToggle();
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);

  const handleLike = useCallback(() => {
    likeMutation.mutate(post.id);
  }, [post.id, likeMutation]);

  const handleTextLayout = useCallback(
    (e: { nativeEvent: { lines: unknown[] } }) => {
      if (!expanded && e.nativeEvent.lines.length > MAX_PREVIEW_LINES) {
        setIsTruncated(true);
      }
    },
    [expanded],
  );

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar uri={post.author.avatarUrl} />
        <View style={styles.headerText}>
          <Text style={styles.displayName} numberOfLines={1}>
            {post.author.displayName}
          </Text>
          {post.author.username ? (
            <Text style={styles.username} numberOfLines={1}>
              @{post.author.username}
            </Text>
          ) : null}
        </View>
      </View>

      {isPaid ? (
        <PaidLock coverUrl={post.coverUrl} />
      ) : (
        <>
          {post.coverUrl ? (
            <Image
              source={{ uri: post.coverUrl }}
              style={styles.cover}
              contentFit="cover"
              transition={200}
            />
          ) : null}
          {post.title ? <Text style={styles.title}>{post.title}</Text> : null}
          {post.preview ? (
            <View>
              <Text
                style={styles.preview}
                numberOfLines={expanded ? undefined : MAX_PREVIEW_LINES}
                onTextLayout={handleTextLayout}
              >
                {post.preview}
              </Text>
              {isTruncated && !expanded ? (
                <Text style={styles.showMore} onPress={() => setExpanded(true)}>
                  Показать ещё
                </Text>
              ) : null}
            </View>
          ) : null}
        </>
      )}

      <View style={styles.counters}>
        <Counter icon="heart" count={post.likesCount} active={post.isLiked} onPress={handleLike} />
        <Counter icon="comment" count={post.commentsCount} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  displayName: {
    ...typography.title,
    fontSize: 15,
    color: colors.textPrimary,
  },
  username: {
    ...typography.meta,
    color: colors.textMuted,
  },
  cover: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  preview: {
    ...typography.body,
    color: colors.textSecondary,
  },
  showMore: {
    ...typography.body,
    color: colors.accent,
    marginTop: spacing.xxs,
  },
  counters: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
});
