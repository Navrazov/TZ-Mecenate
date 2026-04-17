import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, radii, shadows, spacing } from '../theme';

function usePulse() {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return opacity;
}

function Bone({ style }: { style: object }) {
  const opacity = usePulse();
  return <Animated.View style={[styles.bone, style, { opacity }]} />;
}

export function PostCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Bone style={styles.avatar} />
        <Bone style={styles.name} />
      </View>
      <Bone style={styles.cover} />
    </View>
  );
}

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
  bone: {
    backgroundColor: colors.skeleton,
    borderRadius: radii.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  name: {
    width: 120,
    height: 14,
    borderRadius: radii.sm,
  },
  cover: {
    width: '100%',
    height: 48,
    borderRadius: radii.md,
  },
});
