// src/components/ContactCard.js
// ─────────────────────────────────────────────
// Single contact row card shown in the list.
// ─────────────────────────────────────────────

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import PressableCard from './PressableCard';
import { COLORS, FONTS, SPACING } from '../styles/theme';

const ContactCard = ({ contact, onPress, onToggleFavorite }) => {
  return (
    <PressableCard onPress={onPress} style={styles.card}>
      {/* Avatar */}
      <Avatar name={contact.name} size={48} />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{contact.name}</Text>
        <Text style={styles.phone} numberOfLines={1}>{contact.phone}</Text>
      </View>

      {/* Favorite star button */}
      <Pressable
        onPress={() => onToggleFavorite(contact.id)}
        hitSlop={10}
        style={styles.starBtn}
      >
        <Ionicons
          name={contact.isFavorite ? 'star' : 'star-outline'}
          size={22}
          color={contact.isFavorite ? COLORS.green : COLORS.textMuted}
        />
      </Pressable>
    </PressableCard>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    gap: SPACING.md,
  },
  info: {
    flex: 1,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: FONTS.md,
    fontWeight: FONTS.semibold,
    marginBottom: 2,
  },
  phone: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sm,
  },
  starBtn: {
    padding: SPACING.xs,
  },
});

export default ContactCard;
