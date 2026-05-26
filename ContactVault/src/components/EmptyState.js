// src/components/EmptyState.js
// ─────────────────────────────────────────────
// Shown when contact list is empty or search
// returns no results.
// ─────────────────────────────────────────────

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../styles/theme';

const EmptyState = ({ icon = 'people-outline', title, subtitle }) => (
  <View style={styles.container}>
    <Ionicons name={icon} size={64} color={COLORS.textMuted} />
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    gap: SPACING.sm,
  },
  title: {
    color: COLORS.textSecondary,
    fontSize: FONTS.lg,
    fontWeight: FONTS.semibold,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: FONTS.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;
