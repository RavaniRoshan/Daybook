export interface WriterProfile {
  id: string;
  name: string;
  subtitle?: string;
  matchTerms: string[];
  gmailQuery: string;
  enabled: boolean;
  isCuratedDefault?: boolean;
  isIgnored?: boolean;
  sampleEmail?: string;
}

export interface NewsletterIssue {
  id: string;
  threadId: string;
  writerId: string;
  writerName: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  snippet: string;
  excerpt: string;
  publishedAt: number;
  publishedLabel: string;
  readingTimeMinutes: number;
  wordCount: number;
  rawHtml: string;
  cleanedHtml: string;
  plainText: string;
  listUnsubscribe?: string;
  readabilityScore: number;
}

export interface DiscoveredPublication {
  key: string;
  name: string;
  senderEmail: string;
  issueCount: number;
  latestSubject: string;
  latestDate: number;
  avgWordCount: number;
  isFollowed: boolean;
  isIgnored: boolean;
}

export type QueueFilter = 'queue' | 'all' | 'saved' | 'archived';

export type ReadingSurface = 'paper' | 'sepia' | 'night';
export type ReadingFontSize = 'sm' | 'md' | 'lg';

export interface ReadingPreferences {
  fontSize: ReadingFontSize;
  surface: ReadingSurface;
  appDarkMode: boolean;
}
