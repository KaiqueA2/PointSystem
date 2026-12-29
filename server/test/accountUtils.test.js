import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateInitialPassword,
  normalizeOptionalEmail,
  normalizeUsername,
  validNewPassword,
  validateNewUsername,
} from '../src/accountUtils.js';

test('normalizes login names case-insensitively and accepts migrated email usernames', () => {
  assert.equal(normalizeUsername('  ALUNO@EXAMPLE.TEST '), 'aluno@example.test');
});

test('restricts newly-created usernames to the supported format', () => {
  assert.equal(validateNewUsername('  Aluno.02 '), 'aluno.02');
  assert.equal(validateNewUsername('ab'), null);
  assert.equal(validateNewUsername('aluno nome'), null);
});

test('treats email as optional and validates it when supplied', () => {
  assert.equal(normalizeOptionalEmail(''), null);
  assert.equal(normalizeOptionalEmail('  Aluno@Example.test '), 'aluno@example.test');
  assert.equal(normalizeOptionalEmail('not-an-email'), undefined);
});

test('enforces bcrypt-compatible new password limits', () => {
  assert.equal(validNewPassword('A-strong-pass-12'), true);
  assert.equal(validNewPassword('short'), false);
  assert.equal(validNewPassword('é'.repeat(37)), false);
});

test('generates one-time passwords with sufficient random material', () => {
  const password = generateInitialPassword();
  assert.equal(password.length, 24);
  assert.match(password, /^[A-Za-z0-9_-]+$/);
});
