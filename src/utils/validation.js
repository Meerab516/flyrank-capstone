const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFullName(fullName) {
  if (!fullName.trim()) {
    return 'Full name is required';
  }
  return '';
}

export function validateEmail(email) {
  if (!email.trim()) {
    return 'Email is required';
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return '';
}

export function validateSettingsForm(values) {
  return {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
  };
}

export function hasValidationErrors(errors) {
  return Object.values(errors).some(Boolean);
}
