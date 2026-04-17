import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { MoneyIcon } from './MoneyIcon';
import { colors, radii, spacing, typography } from '../theme';

interface PaidLockProps {
  coverUrl?: string;
}

export function PaidLock({ coverUrl }: PaidLockProps) {
  return (
    <View style={styles.wrapper}>
      {coverUrl ? (
        <Image
          source={{ uri: coverUrl }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          blurRadius={20}
          transition={200}
        />
      ) : null}
      <View style={styles.overlay} />
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <MoneyIcon />
        </View>
        <Text style={styles.title}>
          Контент скрыт пользователем.{'\n'}Доступ откроется после доната
        </Text>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          disabled
        >
          <Text style={styles.buttonLabel}>Отправить донат</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    aspectRatio: 16 / 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    gap: spacing.md,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.caption,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.sm,
    opacity: 1,
  },
  buttonPressed: {
    backgroundColor: colors.accentPressed,
  },
  buttonLabel: {
    ...typography.button,
    color: '#FFFFFF',
    fontSize: 13,
  },
});
