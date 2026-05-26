// src/components/GreenButton.js
// ─────────────────────────────────────────────
// Animated green action button with press effect.
// ─────────────────────────────────────────────

import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { COLORS, FONTS, RADIUS, SPACING } from '../styles/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const GreenButton = ({ title, onPress, loading = false, variant = 'primary', style }) => {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={loading ? null : onPress}
      onPressIn={() => { scale.value = withSpring(0.96); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      style={[
        styles.button,
        variant === 'outline' && styles.outline,
        variant === 'danger'  && styles.danger,
        style,
        animStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#000' : COLORS.green}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.label,
            variant === 'outline' && styles.labelOutline,
            variant === 'danger'  && styles.labelDanger,
          ]}
        >
          {title}
        </Text>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.green,
    paddingVertical: SPACING.sm + 4,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.green,
  },
  danger: {
    backgroundColor: COLORS.red,
  },
  label: {
    color: '#000000',
    fontSize: FONTS.md,
    fontWeight: FONTS.bold,
    letterSpacing: 0.5,
  },
  labelOutline: {
    color: COLORS.green,
  },
  labelDanger: {
    color: '#FFFFFF',
  },
});

export default GreenButton;
