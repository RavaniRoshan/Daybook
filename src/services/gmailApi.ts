import DOMPurify from 'dompurify';
import type { NewsletterIssue, WriterProfile } from '../types/newsletter';
import {
  computeReadingStats,
  extractHeaderMap,
  extractMimeBodies,
  formatIssueDate,
  GmailMessagePart,
  stripEmailClutter,
  stripHtmlToText,
} from '../utils/htmlCleaner';
import {
  buildGmailSearchQueries,
  classifyReadableNewsletter,
  parseFromHeader,
} from '../utils/newsletterClassifier';

export class GmailAuthError extends Error {
  constructor(message = 'Your Gmail session expired. Please reconnect to continue reading.') {
    super(message);
    this.name = 'GmailAuthError';
  }
}

interface GmailListResponse {
  messages?: Array<{ id: string; threadId: string }>;
  nextPageToken?: string;
}

interface GmailMessageResponse {
  id: string;
  threadId: string;
  internalDate?: string;
  snippet?: string;
  payload?: GmailMessagePart & {
    headers?: Array<{ name: string; value: string }>;
  };
}

const GMAIL_API_BASE = 'https://gmail.googleapis.com/gmail/v1/users/me';

async function gmailFetch<T>(url: string, accessToken: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (res.status === 401 || res.status === 403) {
    throw new GmailAuthError();
  }

  if (!res.ok) {
    const errorText = await res.text().catch(() => '');
    throw new Error(`Gmail request failed (${res.status}): ${errorText || res.statusText}`);
  }

  return (await res.json()) as T;
}

function sanitizeNewsletterHtml(rawCleanHtml: string): string {
  const sanitized = DOMPurify.sanitize(rawCleanHtml, {
    ALLOWED_TAGS: [
      'p',
      'br',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'blockquote',
      'ul',
      'ol',
      'li',
      'strong',
      'b',
      'em',
      'i',
      'u',
      'a',
      'img',
      'figure',
      'figcaption',
      'hr',
      'pre',
      'code',
      'div',
      'span',
      'sub',
      'sup',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'target', 'rel', 'referrerpolicy'],
    ALLOW_DATA_ATTR: false,
  });

  if (typeof document === 'undefined') return sanitized;

  const template = document.createElement('template');
  template.innerHTML = sanitized;

  template.content.querySelectorAll('a').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (!href || href.startsWith('javascript:')) {
      link.removeAttribute('href');
    } else {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  template.content.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src') || '';
    if (!src || src.startsWith('cid:')) {
      img.remove();
      return;
    }
    img.setAttribute('referrerpolicy', 'no-referrer');
    img.setAttribute('loading', 'lazy');
  });

  return template.innerHTML;
}

async function mapInBatches<T, R>(
  items: T[],
  batchSize: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const slice = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(slice.map(fn));
    results.push(...batchResults);
  }
  return results;
}

export interface NewsletterFeedResult {
  followedIssues: NewsletterIssue[];
  discoveredIssues: NewsletterIssue[];
  totalScanned: number;
}

export async function fetchNewsletterFeed(
  accessToken: string,
  writers: WriterProfile[],
  onProgress?: (loaded: number, total: number) => void
): Promise<NewsletterFeedResult> {
  const { writerQuery, discoveryQuery } = buildGmailSearchQueries(writers);

  const [writerList, discoveryList] = await Promise.all([
    gmailFetch<GmailListResponse>(
      `${GMAIL_API_BASE}/messages?q=${encodeURIComponent(writerQuery)}&maxResults=35`,
      accessToken
    ),
    gmailFetch<GmailListResponse>(
      `${GMAIL_API_BASE}/messages?q=${encodeURIComponent(discoveryQuery)}&maxResults=45`,
      accessToken
    ),
  ]);

  const seenIds = new Set<string>();
  const messageRefs: Array<{ id: string; threadId: string }> = [];

  for (const msg of [...(writerList.messages || []), ...(discoveryList.messages || [])]) {
    if (!seenIds.has(msg.id)) {
      seenIds.add(msg.id);
      messageRefs.push(msg);
    }
  }

  if (messageRefs.length === 0) {
    return { followedIssues: [], discoveredIssues: [], totalScanned: 0 };
  }

  let loadedCount = 0;
  const totalCount = messageRefs.length;
  onProgress?.(0, totalCount);

  const rawMessages = await mapInBatches(messageRefs, 8, async (ref) => {
    try {
      const msg = await gmailFetch<GmailMessageResponse>(
        `${GMAIL_API_BASE}/messages/${encodeURIComponent(ref.id)}?format=full`,
        accessToken
      );
      return msg;
    } catch (err) {
      if (err instanceof GmailAuthError) throw err;
      return null;
    } finally {
      loadedCount += 1;
      onProgress?.(loadedCount, totalCount);
    }
  });

  const followedIssues: NewsletterIssue[] = [];
  const discoveredIssues: NewsletterIssue[] = [];

  for (const msg of rawMessages) {
    if (!msg || !msg.payload) continue;

    const headers = extractHeaderMap(msg.payload.headers || []);
    const fromRaw = headers['from'] || '';
    const subject = headers['subject'] || '(Untitled Issue)';
    const snippet = msg.snippet || '';
    const dateHeader = headers['date'];
    const publishedAt = msg.internalDate
      ? Number(msg.internalDate)
      : dateHeader
      ? Date.parse(dateHeader) || Date.now()
      : Date.now();

    const { html, text } = extractMimeBodies(msg.payload);
    const uncluttered = stripEmailClutter(html, text);
    const cleanedHtml = sanitizeNewsletterHtml(uncluttered);
    const plainText = text.trim() || stripHtmlToText(cleanedHtml);
    const { wordCount, readingTimeMinutes, excerpt } = computeReadingStats(plainText);

    const classification = classifyReadableNewsletter({
      from: fromRaw,
      subject,
      snippet,
      headers,
      wordCount,
      writers,
    });

    if (!classification.isReadable) {
      continue;
    }

    const parsedFrom = parseFromHeader(fromRaw);
    const writer = classification.matchedWriter;

    const issue: NewsletterIssue = {
      id: msg.id,
      threadId: msg.threadId,
      writerId: writer ? writer.id : `discovered-${parsedFrom.email || parsedFrom.name}`,
      writerName: writer ? writer.name : parsedFrom.name,
      senderName: parsedFrom.name,
      senderEmail: parsedFrom.email,
      subject,
      snippet,
      excerpt: excerpt || snippet,
      publishedAt,
      publishedLabel: formatIssueDate(publishedAt),
      readingTimeMinutes,
      wordCount,
      rawHtml: html,
      cleanedHtml,
      plainText,
      listUnsubscribe: headers['list-unsubscribe'],
      readabilityScore: classification.score,
    };

    if (writer && writer.enabled) {
      followedIssues.push(issue);
    } else if (!writer || !writer.isIgnored) {
      discoveredIssues.push(issue);
    }
  }

  followedIssues.sort((a, b) => b.publishedAt - a.publishedAt);
  discoveredIssues.sort((a, b) => b.publishedAt - a.publishedAt);

  return {
    followedIssues,
    discoveredIssues,
    totalScanned: messageRefs.length,
  };
}
