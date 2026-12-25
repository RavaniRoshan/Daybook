import assert from 'node:assert/strict';
import test from 'node:test';
import { formatAuthError } from './authError';

test('formatAuthError explains unauthorized-domain with exact hostname', () => {
  const msg = formatAuthError(
    { code: 'auth/unauthorized-domain', message: 'Firebase: Error (auth/unauthorized-domain).' },
    'daybook.shivamkumar10958.workers.dev'
  );
  assert.match(msg, /daybook\.shivamkumar10958\.workers\.dev/);
  assert.match(msg, /Authorized domains/i);
});

test('formatAuthError handles popup-closed-by-user with domain hint', () => {
  const msg = formatAuthError(
    { code: 'auth/popup-closed-by-user' },
    'daybook.shivamkumar10958.workers.dev'
  );
  assert.match(msg, /closed before completing/i);
  assert.match(msg, /daybook\.shivamkumar10958\.workers\.dev/);
});

test('formatAuthError handles popup-blocked', () => {
  const msg = formatAuthError({ code: 'auth/popup-blocked' }, 'example.com');
  assert.match(msg, /blocked/i);
  assert.match(msg, /allow pop-ups/i);
});

test('formatAuthError handles network and unknown errors cleanly', () => {
  assert.match(formatAuthError({ code: 'auth/network-request-failed' }, 'example.com'), /Network error/i);
  assert.match(formatAuthError({ code: 'auth/custom-code' }, 'example.com'), /auth\/custom-code/);
  assert.match(formatAuthError(new Error('unexpected'), 'example.com'), /try again/i);
});
