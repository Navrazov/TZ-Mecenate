import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { HeartIcon } from './icons/HeartIcon';
import { CommentIcon } from './icons/CommentIcon';
import { colors, spacing, typography } from '../theme';

interface CounterProps {
  icon: 'heart' | 'comment';
  count: number;
  active?: boolean;
  onPress?: () => void;
}

function formatCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 10_000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return Math.round(n / 1000) + 'k';
}

export const Counter = React.memo(function Counter({
  icon,
  count,
  active = false,
  onPress,
}: CounterProps) {
  const tint = icon === 'heart' && active ? colors.likeActive : colors.textSecondary;

  const iconElement =
    icon === 'heart' ? (
      <HeartIcon size={18} color={tint} filled={active} />
    ) : (
      <CommentIcon size={18} color={tint} />
    );

  const content = (
    <>
      {iconElement}
      <Text style={[styles.count, { color: tint }]}>{formatCount(count)}</Text>
    </>
  );

  if (onPress) {
    return (
      <Pressable style={styles.row} onPress={onPress} hitSlop={8}>
        {content}
      </Pressable>
    );
  }

  return <View style={styles.row}>{content}</View>;
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginRight: spacing.lg,
  },
  count: {
    ...typography.meta,
  },
});
