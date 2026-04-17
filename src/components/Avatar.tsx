import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '../theme';

interface AvatarProps {
  uri?: string;
  size?: number;
}

export const Avatar = React.memo(function Avatar({ uri, size = 36 }: AvatarProps) {
  const dimensions = { width: size, height: size, borderRadius: size / 2 };
  if (!uri) {
    return <View style={[styles.placeholder, dimensions]} />;
  }
  return (
    <Image
      source={{ uri }}
      style={[styles.placeholder, dimensions]}
      contentFit="cover"
      transition={150}
    />
  );
});

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: colors.surfaceMuted,
  },
});
