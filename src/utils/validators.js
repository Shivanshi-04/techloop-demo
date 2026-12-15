export function validateRequired(value, label = 'This field') {
  if (!String(value ?? '').trim()) {
    return `${label} is required.`;
  }
  return '';
}

export function validateEmail(value) {
  const cleaned = String(value ?? '').trim();
  if (!cleaned) return 'Email address is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/**
 * Validate standard 10-digit Indian mobile numbers (starting with 6, 7, 8, or 9).
 */
export function validateIndianMobile(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (!digits) return 'Mobile number is required.';
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return 'Enter a valid 10-digit Indian mobile number.';
  }
  return '';
}

export function validatePinCode(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (!digits) return 'PIN code is required.';
  if (!/^\d{6}$/.test(digits)) {
    return 'Enter a valid 6-digit Indian PIN code.';
  }
  return '';
}
