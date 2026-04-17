import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { colors, radii, spacing, typography } from '../theme';

const illustration = require('../assets/illustration_sticker.svg');

interface EmptyStateProps {
  onAction: () => void;
}

export function EmptyState({ onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Image source={illustration} style={styles.illustration} contentFit="contain" />
      <Text style={styles.title}>По вашему запросу ничего не найдено</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onAction}
        accessibilityRole="button"
      >
        <Text style={styles.buttonLabel}>На главную</Text>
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
