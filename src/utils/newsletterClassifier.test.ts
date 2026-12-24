import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CURATED_WRITERS,
  parseFromHeader,
  classifyReadableNewsletter,
  buildGmailSearchQueries,
  createCustomWriter,
} from './newsletterClassifier';

test('parseFromHeader extracts display name, email, and domain', () => {
  const parsed = parseFromHeader('"Shane Parrish (Farnam Street)" <shane@fs.blog>');
  assert.equal(parsed.name, 'Shane Parrish (Farnam Street)');
  assert.equal(parsed.email, 'shane@fs.blog');
  assert.equal(parsed.domain, 'fs.blog');

  const bare = parseFromHeader('james@jamesclear.com');
  assert.equal(bare.email, 'james@jamesclear.com');
  assert.equal(bare.domain, 'jamesclear.com');
});

test('classifyReadableNewsletter accepts Brain Food, James Clear, and COBLY', () => {
  const brainFood = classifyReadableNewsletter({
    from: 'Farnam Street <shane@fs.blog>',
    subject: 'Brain Food: Thinking in Bets and Second-Order Effects',
    snippet: 'Here is what I have been pondering this Sunday...',
    headers: { 'list-unsubscribe': '<mailto:unsub@fs.blog>' },
    wordCount: 820,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(brainFood.isReadable, true);
  assert.equal(brainFood.matchedWriter?.name, 'Brain Food');

  const jamesClear = classifyReadableNewsletter({
    from: 'James Clear <james@jamesclear.com>',
    subject: '3-2-1: On patience, craft, and daily habits',
    snippet: '3 ideas from me, 2 quotes from others, 1 question for you.',
    headers: { 'list-unsubscribe': '<https://jamesclear.com/unsub>' },
    wordCount: 290,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(jamesClear.isReadable, true);
  assert.equal(jamesClear.matchedWriter?.name, 'James Clear');

  const cobly = classifyReadableNewsletter({
    from: 'COBLY <hello@cobly.io>',
    subject: 'COBLY Weekly #42 — Quiet design systems',
    snippet: 'Welcome back to this week in thoughtful tools.',
    headers: {},
    wordCount: 410,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(cobly.isReadable, true);
  assert.equal(cobly.matchedWriter?.name, 'COBLY');
});

test('classifyReadableNewsletter rejects transactional receipts and OTP emails', () => {
  const receipt = classifyReadableNewsletter({
    from: 'Stripe <receipts@stripe.com>',
    subject: 'Your receipt from Farnam Street #1234-5678',
    snippet: 'Amount paid $100.00',
    headers: {},
    wordCount: 150,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(receipt.isReadable, false);

  const otp = classifyReadableNewsletter({
    from: 'Accounts <no-reply@example.com>',
    subject: 'Your verification code is 492811',
    snippet: 'Enter this one-time password to sign in.',
    headers: { precedence: 'bulk' },
    wordCount: 45,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(otp.isReadable, false);
});

test('classifyReadableNewsletter discovers long-form Substack essays', () => {
  const substack = classifyReadableNewsletter({
    from: 'Robin Sloan <robinsloan@substack.com>',
    subject: 'Notes on slow media and print',
    snippet: 'Dear readers, a long reflection on quiet reading spaces.',
    headers: { 'list-unsubscribe': '<https://substack.com/unsub>' },
    wordCount: 950,
    writers: DEFAULT_CURATED_WRITERS,
  });
  assert.equal(substack.isReadable, true);
  assert.equal(substack.matchedWriter, null);
});

test('buildGmailSearchQueries includes enabled writers and excludes trash/spam', () => {
  const { writerQuery, discoveryQuery } = buildGmailSearchQueries(DEFAULT_CURATED_WRITERS);
  assert.match(writerQuery, /Brain Food/);
  assert.match(writerQuery, /James Clear/);
  assert.match(writerQuery, /COBLY/);
  assert.match(writerQuery, /-in:trash/);
  assert.match(discoveryQuery, /substack\.com/);
});

test('createCustomWriter creates clean search query for domain or writer name', () => {
  const byDomain = createCustomWriter('stratechery.com');
  assert.equal(byDomain.gmailQuery, 'from:stratechery.com');
  assert.equal(byDomain.enabled, true);

  const byName = createCustomWriter('Morgan Housel');
  assert.equal(byName.gmailQuery, '"Morgan Housel"');
  assert.equal(byName.name, 'Morgan Housel');
});
