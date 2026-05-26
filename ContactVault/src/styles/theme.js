// src/styles/theme.js
// ─────────────────────────────────────────────
// Global design tokens for ContactVault.
// Black & white minimalist + green accents.
// ─────────────────────────────────────────────

export const COLORS = {
  // Backgrounds
  bg:         '#000000',   // main screen background
  bgCard:     '#111111',   // card / surface background
  bgInput:    '#1A1A1A',   // text input background
  bgMuted:    '#222222',   // subtle divider / muted area

  // Text
  textPrimary:   '#FFFFFF',
  textSecondary: '#AAAAAA',
  textMuted:     '#555555',

  // Accent
  green:      '#22C55E',   // primary green
  greenDim:   '#16A34A',   // pressed green
  greenGlow:  'rgba(34,197,94,0.15)',  // soft glow

  // Danger
  red:        '#EF4444',
  redDim:     '#DC2626',

  // Border
  border:     '#2A2A2A',
  borderGreen:'#22C55E',
};

export const FONTS = {
  // Sizes
  xs:  11,
  sm:  13,
  md:  15,
  lg:  18,
  xl:  22,
  xxl: 28,

  // Weights (React Native uses string weights)
  regular: '400',
  medium:  '500',
  semibold:'600',
  bold:    '700',
};

export const RADIUS = {
  sm:  8,
  md:  14,
  lg:  20,
  full: 999,
};

export const SPACING = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
};

// Avatar background colors (colorful but muted on dark)
export const AVATAR_COLORS = [
  '#1D4ED8', // blue
  '#7C3AED', // purple
  '#DB2777', // pink
  '#D97706', // amber
  '#059669', // emerald
  '#DC2626', // red
];
