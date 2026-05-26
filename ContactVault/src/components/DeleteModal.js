// src/components/DeleteModal.js
// ─────────────────────────────────────────────
// Confirmation popup before deleting a contact.
// ─────────────────────────────────────────────

import React from 'react';
import { View, Text, Modal, StyleSheet, Pressable } from 'react-native';
import { COLORS, FONTS, RADIUS, SPACING } from '../styles/theme';

const DeleteModal = ({ visible, contactName, onConfirm, onCancel }) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onCancel}
  >
    {/* Dark overlay */}
    <Pressable style={styles.overlay} onPress={onCancel}>
      {/* Card — stop press propagation so tapping card doesn't close */}
      <Pressable style={styles.card} onPress={() => {}}>
        {/* Icon */}
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>🗑️</Text>
        </View>

        <Text style={styles.title}>Delete Contact</Text>
        <Text style={styles.message}>
          Are you sure you want to delete{'\n'}
          <Text style={styles.name}>{contactName}</Text>?{'\n'}
          This action cannot be undone.
        </Text>

        {/* Buttons */}
        <View style={styles.row}>
          <Pressable style={styles.cancelBtn} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable style={styles.deleteBtn} onPress={onConfirm}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </Pressable>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(239,68,68,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  iconText: {
    fontSize: 28,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONTS.xl,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  message: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sm,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  name: {
    color: COLORS.textPrimary,
    fontWeight: FONTS.bold,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.sm,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: SPACING.sm + 4,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: SPACING.sm + 4,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.red,
    alignItems: 'center',
  },
  cancelText: {
    color: COLORS.textSecondary,
    fontWeight: FONTS.semibold,
    fontSize: FONTS.md,
  },
  deleteText: {
    color: '#FFFFFF',
    fontWeight: FONTS.bold,
    fontSize: FONTS.md,
  },
});

export default DeleteModal;
