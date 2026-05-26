// src/components/PressableCard.js
// ─────────────────────────────────────────────
// Animated pressable card — scales down + green
// border glow on press using Reanimated.
// ─────────────────────────────────────────────

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { COLORS, RADIUS } from '../styles/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PressableCard = ({ onPress, style, children }) => {
  const scale      = useSharedValue(1);
  const borderOpacity = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    borderColor: `rgba(34,197,94,${borderOpacity.value})`,
    borderWidth: 1,
  }));

  const handlePressIn = () => {
    scale.value       = withSpring(0.97, { damping: 15, stiffness: 300 });
    borderOpacity.value = withSpring(1);
  };

  const handlePressOut = () => {
    scale.value       = withSpring(1, { damping: 15, stiffness: 300 });
    borderOpacity.value = withSpring(0);
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, animStyle, style]}
    >
      {children}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
  },
});

export default PressableCard;
