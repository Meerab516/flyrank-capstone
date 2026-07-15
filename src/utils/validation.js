const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const VALIDATION_RULES = {
  displayName: {
    required: true,
    minLength: 2,
    maxLength: 50,
  },
  email: {
    required: true,
    pattern: EMAIL_PATTERN,
  },
  bio: {
    maxLength: 200,
  },
  website: {
    pattern: /^https?:\/\/.+/,
  },
};

export function validateField(name, value, rules = VALIDATION_RULES[name]) {
  if (!rules) return '';

  const trimmed = typeof value === 'string' ? value.trim() : value;

  if (rules.required && !trimmed) {
    return 'This field is required.';
  }

  if (!trimmed) return '';

  if (rules.minLength && trimmed.length < rules.minLength) {
    return `Must be at least ${rules.minLength} characters.`;
  }

  if (rules.maxLength && trimmed.length > rules.maxLength) {
    return `Must be no more than ${rules.maxLength} characters.`;
  }

  if (rules.pattern && !rules.pattern.test(trimmed)) {
    if (name === 'email') return 'Enter a valid email address.';
    if (name === 'website') return 'Enter a valid URL starting with http:// or https://.';
    return 'Invalid format.';
  }

  return '';
}

export function validateSettingsForm(formData) {
  const errors = {};

  for (const field of Object.keys(VALIDATION_RULES)) {
    const message = validateField(field, formData[field]);
    if (message) errors[field] = message;
  }

  return errors;
}
