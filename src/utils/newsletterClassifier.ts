import type { DiscoveredPublication, NewsletterIssue, WriterProfile } from '../types/newsletter';

export const DEFAULT_CURATED_WRITERS: WriterProfile[] = [
  {
    id: 'writer-brain-food',
    name: 'Brain Food',
    subtitle: 'Farnam Street · Shane Parrish',
    matchTerms: ['brain food', 'farnam street', 'fs.blog', 'shane parrish'],
    gmailQuery: '("Brain Food" OR "Farnam Street" OR from:fs.blog)',
    enabled: true,
    isCuratedDefault: true,
  },
  {
    id: 'writer-james-clear',
    name: 'James Clear',
    subtitle: '3-2-1 Thursday',
    matchTerms: ['james clear', 'jamesclear.com', '3-2-1'],
    gmailQuery: '("James Clear" OR from:jamesclear.com OR "3-2-1:")',
    enabled: true,
    isCuratedDefault: true,
  },
  {
    id: 'writer-cobly',
    name: 'COBLY',
    subtitle: 'COBLY Digest',
    matchTerms: ['cobly'],
    gmailQuery: '(COBLY OR from:cobly)',
    enabled: true,
    isCuratedDefault: true,
  },
];

const TRANSACTIONAL_SUBJECT_PATTERNS = [
  /\b(receipt|invoice|order confirmation|order #|payment received|payment failed|billing statement)\b/i,
  /\b(verification code|verify your email|confirm your email|one-time password|otp|2fa|two-factor)\b/i,
  /\b(password reset|reset your password|security alert|new sign-in|suspicious login)\b/i,
  /\b(shipped|out for delivery|tracking number|delivery update|your package)\b/i,
  /\b(flight confirmation|boarding pass|itinerary|hotel reservation|booking confirmed)\b/i,
  /\b(liked your post|replied to your|mentioned you|new follower|accepted your invitation)\b/i,
  /\b(statement is ready|tax document|w-2|1099|account summary)\b/i,
];

const TRANSACTIONAL_SENDER_PATTERNS = [
  /^(no-?reply|donotreply|notifications?|alerts?|billing|receipts?|support|security|accounts?)@/i,
  /@(paypal|stripe|chase|bankofamerica|wellsfargo|amazon|uber|lyft|doordash|fedex|ups|usps)\./i,
];

const NEWSLETTER_PLATFORM_DOMAINS = [
  'substack.com',
  'beehiiv.com',
  'ghost.io',
  'buttondown.email',
  'convertkit.com',
  'ck.page',
  'mailchimp.com',
  'mcsv.net',
  'revue.email',
  'paragraph.xyz',
  'fs.blog',
  'jamesclear.com',
  'stratechery.com',
  'densediscovery.com',
  'every.to',
];

export function parseFromHeader(fromRaw: string): { name: string; email: string; domain: string } {
  const trimmed = (fromRaw || '').trim();
  const angleMatch = trimmed.match(/^(?:"?([^"]*?)"?\s*)?<([^>]+@[^>]+)>$/);

  if (angleMatch) {
    const rawName = (angleMatch[1] || '').trim().replace(/^["']|["']$/g, '');
    const email = angleMatch[2].trim().toLowerCase();
    const domain = email.split('@')[1] || '';
    const name = rawName || email.split('@')[0] || email;
    return { name, email, domain };
  }

  const emailMatch = trimmed.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  if (emailMatch) {
    const email = emailMatch[1].toLowerCase();
    const domain = email.split('@')[1] || '';
    const fallbackName = trimmed.replace(emailMatch[0], '').trim() || email.split('@')[0];
    return { name: fallbackName, email, domain };
  }

  return { name: trimmed || 'Unknown Sender', email: '', domain: '' };
}

export function matchWriter(
  fromRaw: string,
  subject: string,
  writers: WriterProfile[]
): WriterProfile | null {
  const { name, email, domain } = parseFromHeader(fromRaw);
  const haystack = `${name} ${email} ${domain} ${subject}`.toLowerCase();

  for (const writer of writers) {
    if (writer.isIgnored) continue;
    const matched = writer.matchTerms.some((term) => {
      const normalized = term.trim().toLowerCase();
      return normalized.length > 0 && haystack.includes(normalized);
    });
    if (matched) {
      return writer;
    }
  }
  return null;
}

export function isTransactionalNoise(subject: string, senderEmail: string, snippet = ''): boolean {
  const combinedText = `${subject} ${snippet}`.trim();
  if (TRANSACTIONAL_SUBJECT_PATTERNS.some((pattern) => pattern.test(combinedText))) {
    return true;
  }
  if (senderEmail && TRANSACTIONAL_SENDER_PATTERNS.some((pattern) => pattern.test(senderEmail))) {
    // Allow if the subject clearly looks like a digest/newsletter/issue
    const looksEditorial = /\b(digest|newsletter|issue|edition|weekly|essay|dispatch|notes)\b/i.test(subject);
    if (!looksEditorial) {
      return true;
    }
  }
  return false;
}

export function hasNewsletterSignals(
  headers: Record<string, string>,
  senderEmail: string
): boolean {
  const normalizedHeaders: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers || {})) {
    normalizedHeaders[key.toLowerCase()] = value;
  }

  if (normalizedHeaders['list-unsubscribe'] || normalizedHeaders['list-id']) {
    return true;
  }
  const precedence = (normalizedHeaders['precedence'] || '').toLowerCase();
  if (precedence === 'bulk' || precedence === 'list') {
    return true;
  }
  const xMailer = (normalizedHeaders['x-mailer'] || '').toLowerCase();
  if (/substack|convertkit|mailchimp|beehiiv|ghost|campaign monitor/i.test(xMailer)) {
    return true;
  }

  const domain = (senderEmail.split('@')[1] || '').toLowerCase();
  return NEWSLETTER_PLATFORM_DOMAINS.some((platform) => domain.includes(platform));
}

export interface ClassificationResult {
  isReadable: boolean;
  score: number;
  matchedWriter: WriterProfile | null;
  reason: string;
}

export function classifyReadableNewsletter(input: {
  from: string;
  subject: string;
  snippet: string;
  headers: Record<string, string>;
  wordCount: number;
  writers: WriterProfile[];
}): ClassificationResult {
  const { email } = parseFromHeader(input.from);
  const matchedWriter = matchWriter(input.from, input.subject, input.writers);
  const transactional = isTransactionalNoise(input.subject, email, input.snippet);

  if (transactional) {
    return {
      isReadable: false,
      score: 0,
      matchedWriter,
      reason: 'Transactional notification or receipt',
    };
  }

  const signals = hasNewsletterSignals(input.headers, email);
  let score = 0;

  if (matchedWriter && matchedWriter.enabled) score += 50;
  if (signals) score += 30;
  if (input.wordCount >= 180) score += 20;
  else if (input.wordCount >= 90) score += 10;
  if (input.wordCount >= 450) score += 10;

  if (matchedWriter && matchedWriter.enabled && input.wordCount >= 45) {
    return {
      isReadable: true,
      score: Math.min(100, score + 10),
      matchedWriter,
      reason: `Matched curated writer: ${matchedWriter.name}`,
    };
  }

  if (signals && input.wordCount >= 160) {
    return {
      isReadable: true,
      score: Math.min(100, score),
      matchedWriter,
      reason: 'Detected readable long-form newsletter',
    };
  }

  return {
    isReadable: false,
    score,
    matchedWriter,
    reason: 'Insufficient reading length or newsletter signals',
  };
}

export function buildGmailSearchQueries(writers: WriterProfile[]): {
  writerQuery: string;
  discoveryQuery: string;
} {
  const activeTerms = writers
    .filter((w) => w.enabled && !w.isIgnored)
    .map((w) => w.gmailQuery)
    .filter(Boolean);

  const writerQuery =
    activeTerms.length > 0
      ? `(${activeTerms.join(' OR ')}) -in:trash -in:spam`
      : 'list:* -in:trash -in:spam';

  // Broad discovery query for readable digests with unsubscribe headers or newsletter platforms
  const discoveryQuery =
    '(list:* OR from:substack.com OR from:beehiiv.com OR from:ghost.io OR from:buttondown.email OR from:convertkit.com OR "unsubscribe" OR "View in browser") -in:trash -in:spam -category:social';

  return { writerQuery, discoveryQuery };
}

export function groupDiscoveredPublications(
  issues: NewsletterIssue[],
  writers: WriterProfile[]
): DiscoveredPublication[] {
  const map = new Map<
    string,
    {
      key: string;
      name: string;
      senderEmail: string;
      issueCount: number;
      latestSubject: string;
      latestDate: number;
      totalWords: number;
    }
  >();

  for (const issue of issues) {
    const emailKey = (issue.senderEmail || issue.senderName).toLowerCase();
    const existing = map.get(emailKey);
    if (!existing) {
      map.set(emailKey, {
        key: emailKey,
        name: issue.senderName || issue.writerName,
        senderEmail: issue.senderEmail,
        issueCount: 1,
        latestSubject: issue.subject,
        latestDate: issue.publishedAt,
        totalWords: issue.wordCount,
      });
    } else {
      existing.issueCount += 1;
      existing.totalWords += issue.wordCount;
      if (issue.publishedAt > existing.latestDate) {
        existing.latestDate = issue.publishedAt;
        existing.latestSubject = issue.subject;
      }
    }
  }

  const results: DiscoveredPublication[] = [];
  for (const entry of map.values()) {
    const matched = matchWriter(
      `${entry.name} <${entry.senderEmail}>`,
      entry.latestSubject,
      writers
    );
    const ignoredMatch = writers.find(
      (w) =>
        w.isIgnored &&
        w.matchTerms.some((t) =>
          `${entry.name} ${entry.senderEmail}`.toLowerCase().includes(t.toLowerCase())
        )
    );
    results.push({
      key: entry.key,
      name: matched ? matched.name : entry.name,
      senderEmail: entry.senderEmail,
      issueCount: entry.issueCount,
      latestSubject: entry.latestSubject,
      latestDate: entry.latestDate,
      avgWordCount: Math.round(entry.totalWords / entry.issueCount),
      isFollowed: Boolean(matched && matched.enabled),
      isIgnored: Boolean(ignoredMatch),
    });
  }

  return results.sort((a, b) => b.latestDate - a.latestDate);
}

export function createCustomWriter(nameOrEmail: string): WriterProfile {
  const cleaned = nameOrEmail.trim();
  const isEmail = cleaned.includes('@');
  const isDomain = !isEmail && cleaned.includes('.') && !cleaned.includes(' ');
  const displayName = isEmail
    ? cleaned.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : cleaned;

  const query = isEmail || isDomain ? `from:${cleaned}` : `"${cleaned}"`;

  return {
    id: `writer-custom-${cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: displayName,
    subtitle: isEmail || isDomain ? cleaned : 'Custom Writer',
    matchTerms: [cleaned.toLowerCase()],
    gmailQuery: query,
    enabled: true,
    isCuratedDefault: false,
    sampleEmail: isEmail ? cleaned : undefined,
  };
}
