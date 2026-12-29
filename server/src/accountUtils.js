import crypto from 'node:crypto';

const newUsernamePattern = /^[a-z0-9][a-z0-9._-]{2,31}$/;

export function normalizeUsername(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function validateNewUsername(value) {
  const username = normalizeUsername(value);
  return newUsernamePattern.test(username) ? username : null;
}

export function normalizeOptionalEmail(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string') return undefined;
  const email = value.trim().toLowerCase();
  if (
    email.length > 320 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return undefined;
  }
  return email;
}

export function validNewPassword(value) {
  return (
    typeof value === 'string' &&
    value.length >= 12 &&
    Buffer.byteLength(value, 'utf8') <= 72
  );
}

export function generateInitialPassword() {
  return crypto.randomBytes(18).toString('base64url');
}
