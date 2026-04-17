import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { colors, radii, spacing, typography } from '../theme';

const illustration = require('../assets/illustration_sticker.svg');

interface PostCardErrorProps {
  onRetry: () => void;
}

export function PostCardError({ onRetry }: PostCardErrorProps) {
  return (
    <View style={styles.container}>
      <Image source={illustration} style={styles.illustration} contentFit="contain" />
      <Text style={styles.title}>Не удалось загрузить публикацию</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onRetry}
        accessibilityRole="button"
      >
        <Text style={styles.buttonLabel}>Повторить</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  illustration: {
    width: 96,
    height: 96,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: colors.accentPressed,
  },
  buttonLabel: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
