// src/screens/AddEditScreen.js
// ─────────────────────────────────────────────
// Add a new contact OR edit an existing one.
// route.params.contact is present when editing.
// ─────────────────────────────────────────────

import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  KeyboardAvoidingView, Platform, Pressable,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { addContact, updateContact } from '../storage/contactStorage';
import { validateContact }           from '../utils/validation';
import FormInput   from '../components/FormInput';
import GreenButton from '../components/GreenButton';
import Avatar      from '../components/Avatar';
import { COLORS, FONTS, SPACING, RADIUS } from '../styles/theme';

const EMPTY_FORM = { name: '', phone: '', email: '', address: '' };

const AddEditScreen = ({ route, navigation }) => {
  const existing = route.params?.contact;       // undefined if adding
  const isEdit   = !!existing;

  // Pre-fill form when editing
  const [form,    setForm]    = useState(
    isEdit
      ? { name: existing.name, phone: existing.phone, email: existing.email || '', address: existing.address || '' }
      : EMPTY_FORM
  );
  const [errors,  setErrors]  = useState({});
  const [saving,  setSaving]  = useState(false);

  // ── Update a single field ──
  const setField = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear that field's error as user types
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // ── Save ──
  const handleSave = async () => {
    const { isValid, errors: errs } = validateContact(form);
    if (!isValid) { setErrors(errs); return; }

    setSaving(true);
    try {
      if (isEdit) {
        await updateContact({ ...existing, ...form });
      } else {
        await addContact(form);
      }
      navigation.goBack();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Avatar Preview ── */}
        <Animated.View entering={FadeInDown.springify()} style={styles.avatarRow}>
          <Avatar name={form.name || '?'} size={72} />
          <View>
            <Text style={styles.avatarName}>{form.name || 'New Contact'}</Text>
            <Text style={styles.avatarSub}>{isEdit ? 'Editing contact' : 'Adding new contact'}</Text>
          </View>
        </Animated.View>

        {/* ── Form ── */}
        <Animated.View entering={FadeInDown.delay(60).springify()} style={styles.formCard}>
          <FormInput
            label="Full Name *"
            value={form.name}
            onChangeText={setField('name')}
            placeholder="e.g. Jane Doe"
            error={errors.name}
          />
          <FormInput
            label="Phone Number *"
            value={form.phone}
            onChangeText={setField('phone')}
            placeholder="e.g. +91 9876543210"
            keyboardType="phone-pad"
            autoCapitalize="none"
            error={errors.phone}
          />
          <FormInput
            label="Email Address"
            value={form.email}
            onChangeText={setField('email')}
            placeholder="e.g. jane@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />
          <FormInput
            label="Address"
            value={form.address}
            onChangeText={setField('address')}
            placeholder="e.g. 123 Main St, Mumbai"
            multiline
            error={errors.address}
          />
        </Animated.View>

        {/* ── Buttons ── */}
        <Animated.View entering={FadeInDown.delay(120).springify()} style={styles.btnRow}>
          <GreenButton
            title={isEdit ? 'Save Changes' : 'Add Contact'}
            onPress={handleSave}
            loading={saving}
            style={styles.saveBtn}
          />
          <GreenButton
            title="Cancel"
            onPress={() => navigation.goBack()}
            variant="outline"
            style={styles.cancelBtn}
          />
        </Animated.View>

        {/* Required fields note */}
        <Text style={styles.reqNote}>* Required fields</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },

  // Avatar preview
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarName: {
    color: COLORS.textPrimary,
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
  },
  avatarSub: {
    color: COLORS.textMuted,
    fontSize: FONTS.sm,
    marginTop: 2,
  },

  // Form card
  formCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },

  // Buttons
  btnRow: {
    gap: SPACING.sm,
  },
  saveBtn: {
    width: '100%',
  },
  cancelBtn: {
    width: '100%',
  },
  reqNote: {
    color: COLORS.textMuted,
    fontSize: FONTS.xs,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
});

export default AddEditScreen;
