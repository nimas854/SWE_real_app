// src/screens/DetailScreen.js
// ─────────────────────────────────────────────
// Shows full details of one contact.
// Provides Edit and Delete actions.
// ─────────────────────────────────────────────

import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { deleteContact, toggleFavorite, loadContacts } from '../storage/contactStorage';
import Avatar      from '../components/Avatar';
import GreenButton from '../components/GreenButton';
import DeleteModal from '../components/DeleteModal';
import { COLORS, FONTS, SPACING, RADIUS } from '../styles/theme';

const DetailScreen = ({ route, navigation }) => {
  // contact passed from Home; we also keep a local copy so favorites refresh
  const [contact,       setContact]       = useState(route.params.contact);
  const [deleteVisible, setDeleteVisible] = useState(false);

  // Keep header updated if user edits then comes back
  useEffect(() => {
    navigation.setOptions({ title: contact.name });
  }, [contact.name]);

  // ── Reload latest data for this contact when screen focuses ──
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      const all = await loadContacts();
      const updated = all.find((c) => c.id === contact.id);
      if (updated) setContact(updated);
    });
    return unsubscribe;
  }, [navigation]);

  // ── Toggle favorite ──
  const handleToggleFav = async () => {
    const all = await toggleFavorite(contact.id);
    const updated = all.find((c) => c.id === contact.id);
    if (updated) setContact(updated);
  };

  // ── Delete confirmed ──
  const handleDelete = async () => {
    setDeleteVisible(false);
    await deleteContact(contact.id);
    navigation.goBack();
  };

  const InfoRow = ({ icon, label, value }) => {
    if (!value || !value.trim()) return null;
    return (
      <Animated.View entering={FadeInDown.springify()} style={styles.infoRow}>
        <View style={styles.infoIcon}>
          <Ionicons name={icon} size={18} color={COLORS.green} />
        </View>
        <View style={styles.infoText}>
          <Text style={styles.infoLabel}>{label}</Text>
          <Text style={styles.infoValue}>{value}</Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Avatar + Name Hero ── */}
        <Animated.View entering={FadeInDown.springify()} style={styles.hero}>
          <Avatar name={contact.name} size={90} />
          <Text style={styles.heroName}>{contact.name}</Text>

          {/* Favorite badge */}
          {contact.isFavorite && (
            <View style={styles.favBadge}>
              <Ionicons name="star" size={12} color={COLORS.green} />
              <Text style={styles.favBadgeText}>Favorite</Text>
            </View>
          )}
        </Animated.View>

        {/* ── Info Card ── */}
        <View style={styles.infoCard}>
          <InfoRow icon="call-outline"       label="Phone"   value={contact.phone} />
          <InfoRow icon="mail-outline"       label="Email"   value={contact.email} />
          <InfoRow icon="location-outline"   label="Address" value={contact.address} />
          <InfoRow icon="calendar-outline"   label="Added"
            value={new Date(contact.createdAt).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          />
        </View>

        {/* ── Action Buttons ── */}
        <View style={styles.actions}>
          <GreenButton
            title="✏️  Edit Contact"
            onPress={() => navigation.navigate('AddEdit', { contact })}
            style={styles.btnFull}
          />
          <GreenButton
            title={contact.isFavorite ? '★  Remove Favorite' : '☆  Add to Favorites'}
            onPress={handleToggleFav}
            variant="outline"
            style={styles.btnFull}
          />
          <GreenButton
            title="🗑️  Delete Contact"
            onPress={() => setDeleteVisible(true)}
            variant="danger"
            style={styles.btnFull}
          />
        </View>
      </ScrollView>

      {/* ── Delete Confirmation Modal ── */}
      <DeleteModal
        visible={deleteVisible}
        contactName={contact.name}
        onConfirm={handleDelete}
        onCancel={() => setDeleteVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  // Hero section
  hero: {
    alignItems: 'center',
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  heroName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.xxl,
    fontWeight: FONTS.bold,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
  favBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.greenGlow,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.green,
  },
  favBadgeText: {
    color: COLORS.green,
    fontSize: FONTS.xs,
    fontWeight: FONTS.semibold,
  },

  // Info card
  infoCard: {
    backgroundColor: COLORS.bgCard,
    marginHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.md,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.greenGlow,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoText: {
    flex: 1,
  },
  infoLabel: {
    color: COLORS.textMuted,
    fontSize: FONTS.xs,
    fontWeight: FONTS.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 3,
  },
  infoValue: {
    color: COLORS.textPrimary,
    fontSize: FONTS.md,
  },

  // Buttons
  actions: {
    padding: SPACING.md,
    gap: SPACING.sm,
    paddingBottom: SPACING.xl,
  },
  btnFull: {
    width: '100%',
  },
});

export default DetailScreen;
