// src/components/Avatar.js
// ─────────────────────────────────────────────
// Circular avatar showing contact initials.
// ─────────────────────────────────────────────

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getInitials, colorIndexFromName } from '../utils/validation';
import { AVATAR_COLORS, FONTS, COLORS } from '../styles/theme';

const Avatar = ({ name = '', size = 52 }) => {
  const initials = getInitials(name);
  const bgColor  = AVATAR_COLORS[colorIndexFromName(name)];

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.35 }]}>{initials}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: COLORS.textPrimary,
    fontWeight: FONTS.bold,
    letterSpacing: 1,
  },
});

export default Avatar;
