// src/utils/validation.js
// ─────────────────────────────────────────────
// Input validation helpers for contact forms.
// ─────────────────────────────────────────────

/**
 * Validate a contact form object.
 * Returns { isValid: bool, errors: { field: message } }
 */
export const validateContact = (form) => {
  const errors = {};

  // Full Name — required, at least 2 chars
  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  // Phone — required, digits/spaces/dashes/+, 7–15 chars
  const phoneClean = (form.phone || '').replace(/[\s\-\(\)]/g, '');
  if (!phoneClean) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\+?\d{7,15}$/.test(phoneClean)) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  // Email — optional, but if provided must be valid
  if (form.email && form.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
  }

  // Address — optional, no validation needed
  // (just trimmed when saving)

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Get initials from a full name (up to 2 letters).
 * e.g. "John Doe" → "JD", "Alice" → "A"
 */
export const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/**
 * Generate a consistent color index from a string (for avatar backgrounds).
 */
export const colorIndexFromName = (name = '') => {
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return sum % 6; // 6 possible avatar colors
};
