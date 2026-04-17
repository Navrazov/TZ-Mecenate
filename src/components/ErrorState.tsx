import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { colors, radii, spacing, typography } from '../theme';

const illustration = require('../assets/illustration_sticker.svg');

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({
  message = 'Не удалось загрузить публикации',
  onRetry,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Image source={illustration} style={styles.illustration} contentFit="contain" />
      <Text style={styles.title}>{message}</Text>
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
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    gap: spacing.lg,
  },
  illustration: {
    width: 112,
    height: 112,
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
    marginHorizontal: spacing.lg,
  },
  buttonPressed: {
    backgroundColor: colors.accentPressed,
  },
  buttonLabel: {
    ...typography.button,
    color: '#FFFFFF',
  },
});
