import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ReadingQueueView } from './ReadingQueueView';
import type { NewsletterIssue, WriterProfile } from '../types/newsletter';

const SAMPLE_WRITERS: WriterProfile[] = [
  {
    id: 'brain-food',
    name: 'Brain Food',
    matchTerms: ['brain food'],
    gmailQuery: 'from:fs.blog',
    enabled: true,
    isCuratedDefault: true,
  },
  {
    id: 'james-clear',
    name: 'James Clear',
    matchTerms: ['james clear'],
    gmailQuery: 'from:jamesclear.com',
    enabled: true,
    isCuratedDefault: true,
  },
];

const SAMPLE_ISSUES: NewsletterIssue[] = [
  {
    id: 'issue-1',
    threadId: 'thread-1',
    writerId: 'brain-food',
    writerName: 'Brain Food',
    senderName: 'Shane Parrish',
    senderEmail: 'newsletter@fs.blog',
    subject: 'Second-Order Thinking',
    snippet: 'Most people stop at first-order consequences.',
    excerpt: 'Most people stop at first-order consequences.',
    publishedAt: 1735050000000,
    publishedLabel: 'Today',
    readingTimeMinutes: 7,
    wordCount: 1540,
    rawHtml: '<p>Essay</p>',
    cleanedHtml: '<p>Essay</p>',
    plainText: 'Essay',
    readabilityScore: 95,
  },
  {
    id: 'issue-2',
    threadId: 'thread-2',
    writerId: 'james-clear',
    writerName: 'James Clear',
    senderName: 'James Clear',
    senderEmail: 'james@jamesclear.com',
    subject: '3-2-1: On Deliberate Practice',
    snippet: 'Three ideas, two quotes, one question.',
    excerpt: 'Three ideas, two quotes, one question.',
    publishedAt: 1734960000000,
    publishedLabel: 'Yesterday',
    readingTimeMinutes: 3,
    wordCount: 660,
    rawHtml: '<p>Essay</p>',
    cleanedHtml: '<p>Essay</p>',
    plainText: 'Essay',
    readabilityScore: 92,
  },
];

test('ReadingQueueView renders an estimated reading time indicator next to each newsletter issue', () => {
  const html = renderToStaticMarkup(
    <ReadingQueueView
      issues={SAMPLE_ISSUES}
      discoveredCount={0}
      writers={SAMPLE_WRITERS}
      activeFilter="queue"
      selectedWriterId="all"
      searchQuery=""
      readIds={new Set()}
      savedIds={new Set()}
      archivedIds={new Set()}
      isLoading={false}
      syncProgress={null}
      errorMessage={null}
      onSelectWriter={() => {}}
      onSearchChange={() => {}}
      onOpenIssue={() => {}}
      onToggleSave={() => {}}
      onToggleArchive={() => {}}
      onRefresh={() => {}}
      onReconnect={() => {}}
      onOpenWriters={() => {}}
    />
  );

  assert.match(html, /~7 min read/);
  assert.match(html, /Estimated reading time: 7 minutes/);
  assert.match(html, /~3 min read/);
  assert.match(html, /Estimated reading time: 3 minutes/);
  assert.match(html, /~10 min total/);
});
