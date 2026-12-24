import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeBase64Url,
  extractMimeBodies,
  stripEmailClutter,
  stripHtmlToText,
  computeReadingStats,
  formatEstimatedReadingTime,
  formatIssueDate,
} from './htmlCleaner';

test('decodeBase64Url decodes UTF-8 payloads accurately', () => {
  const sample = 'Brain Food — Thinking Clearly';
  const encoded = Buffer.from(sample, 'utf-8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  assert.equal(decodeBase64Url(encoded), sample);
});

test('extractMimeBodies pulls nested multipart/alternative html and text', () => {
  const html = '<p>Hello <strong>reader</strong></p>';
  const text = 'Hello reader';
  const toB64Url = (s: string) =>
    Buffer.from(s, 'utf-8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

  const payload = {
    mimeType: 'multipart/mixed',
    parts: [
      {
        mimeType: 'multipart/alternative',
        parts: [
          { mimeType: 'text/plain', body: { data: toB64Url(text) } },
          { mimeType: 'text/html', body: { data: toB64Url(html) } },
        ],
      },
    ],
  };

  const bodies = extractMimeBodies(payload);
  assert.equal(bodies.html, html);
  assert.equal(bodies.text, text);
});

test('stripEmailClutter removes tracking pixels, preheaders, style tags, and layout tables', () => {
  const messyEmail = `
    <head><style>body { color: red; }</style></head>
    <div style="display:none;font-size:0;">Hidden preview text</div>
    <table width="600" cellpadding="0"><tr><td>
      <p><a href="https://example.com/view">View in browser</a></p>
      <h2>Mental Models for Clarity</h2>
      <p>True insight begins with slowing down your attention.</p>
      <img src="https://open.substack.com/track/abc" width="1" height="1" />
      <p><a href="https://example.com/unsub">Unsubscribe</a></p>
    </td></tr></table>
  `;

  const cleaned = stripEmailClutter(messyEmail);
  assert.doesNotMatch(cleaned, /<style/i);
  assert.doesNotMatch(cleaned, /Hidden preview text/);
  assert.doesNotMatch(cleaned, /open\.substack\.com\/track/);
  assert.doesNotMatch(cleaned, /<table/i);
  assert.doesNotMatch(cleaned, /View in browser/i);
  assert.doesNotMatch(cleaned, /Unsubscribe/i);
  assert.match(cleaned, /Mental Models for Clarity/);
  assert.match(cleaned, /True insight begins with slowing down your attention\./);
});

test('computeReadingStats counts words, reading time, and clean excerpt', () => {
  const prose = Array(440).fill('clarity').join(' ');
  const plain = stripHtmlToText(`<p>${prose}</p>`);
  const stats = computeReadingStats(plain);
  assert.equal(stats.wordCount, 440);
  assert.equal(stats.readingTimeMinutes, 2);
  assert.ok(stats.excerpt.endsWith('…'));
});

test('formatIssueDate returns calm human labels', () => {
  const now = new Date('2026-12-24T12:00:00Z').getTime();
  assert.equal(formatIssueDate(new Date('2026-12-24T08:00:00Z').getTime(), now), 'Today');
  assert.equal(formatIssueDate(new Date('2026-12-23T08:00:00Z').getTime(), now), 'Yesterday');
  assert.equal(formatIssueDate(new Date('2026-12-10T08:00:00Z').getTime(), now), 'Dec 10');
});

test('formatEstimatedReadingTime formats valid and edge-case durations calmly', () => {
  assert.equal(formatEstimatedReadingTime(6), '~6 min read');
  assert.equal(formatEstimatedReadingTime(0), '~1 min read');
  assert.equal(formatEstimatedReadingTime(NaN), '~1 min read');
  assert.equal(formatEstimatedReadingTime(4.6), '~5 min read');
});
