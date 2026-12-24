export interface GmailMessagePart {
  mimeType?: string;
  filename?: string;
  headers?: Array<{ name: string; value: string }>;
  body?: {
    data?: string;
    size?: number;
    attachmentId?: string;
  };
  parts?: GmailMessagePart[];
}

export function decodeBase64Url(data: string): string {
  if (!data) return '';
  const base64 = data.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4;
  const padded = pad ? base64 + '='.repeat(4 - pad) : base64;

  // Works consistently in both modern browsers and Node.js
  const binaryStr =
    typeof atob === 'function'
      ? atob(padded)
      : Buffer.from(padded, 'base64').toString('binary');

  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
}

export function extractHeaderMap(
  headers: Array<{ name: string; value: string }> = []
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const h of headers) {
    if (h.name) {
      map[h.name.toLowerCase()] = h.value || '';
    }
  }
  return map;
}

export function extractMimeBodies(payload?: GmailMessagePart): {
  html: string;
  text: string;
} {
  if (!payload) return { html: '', text: '' };

  let html = '';
  let text = '';

  const walk = (part: GmailMessagePart) => {
    const mime = (part.mimeType || '').toLowerCase();
    if (mime === 'text/html' && part.body?.data && !html) {
      html = decodeBase64Url(part.body.data);
    } else if (mime === 'text/plain' && part.body?.data && !text) {
      text = decodeBase64Url(part.body.data);
    }

    if (Array.isArray(part.parts)) {
      for (const child of part.parts) {
        walk(child);
      }
    }
  };

  walk(payload);
  return { html, text };
}

export function stripHtmlToText(html: string): string {
  if (!html) return '';
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6]|blockquote|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&rsquo;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&rdquo;/gi, '”')
    .replace(/&ldquo;/gi, '“')
    .replace(/&hellip;/gi, '…')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function computeReadingStats(plainText: string): {
  wordCount: number;
  readingTimeMinutes: number;
  excerpt: string;
} {
  const cleaned = (plainText || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) {
    return { wordCount: 0, readingTimeMinutes: 1, excerpt: '' };
  }

  const words = cleaned.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.round(wordCount / 220));

  let excerpt = cleaned.slice(0, 210);
  if (cleaned.length > 210) {
    const lastSpace = excerpt.lastIndexOf(' ');
    if (lastSpace > 120) {
      excerpt = excerpt.slice(0, lastSpace);
    }
    excerpt += '…';
  }

  return { wordCount, readingTimeMinutes, excerpt };
}

export function stripEmailClutter(rawHtml: string, plainTextFallback = ''): string {
  if (!rawHtml || !rawHtml.trim()) {
    if (!plainTextFallback.trim()) return '';
    return plainTextFallback
      .split(/\n{2,}/)
      .map((para) => `<p>${escapeHtml(para.trim()).replace(/\n/g, '<br />')}</p>`)
      .join('\n');
  }

  let html = rawHtml
    // Remove head, style, script, meta, link tags and HTML comments
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    // Remove hidden preheader / preview spans or divs
    .replace(
      /<(div|span|p)[^>]*style\s*=\s*["'][^"']*(display\s*:\s*none|font-size\s*:\s*0|max-height\s*:\s*0|opacity\s*:\s*0|mso-hide\s*:\s*all)[^"']*["'][^>]*>[\s\S]*?<\/\1>/gi,
      ''
    )
    // Remove 1x1 tracking pixels and known open-tracking images
    .replace(
      /<img[^>]*(?:width\s*=\s*["']?[01]["']?[^>]*height\s*=\s*["']?[01]["']?|height\s*=\s*["']?[01]["']?[^>]*width\s*=\s*["']?[01]["']?|open\.substack\.com\/track|list-manage\.com\/track|\/wf\/open|mailtrack\.io|convertkit-mail\d*\.com\/o\/)[^>]*\/?>/gi,
      ''
    )
    // Strip inline style, class, width, height, bgcolor, align clutter from structural tags
    .replace(/\s(?:class|style|bgcolor|align|valign|cellpadding|cellspacing|border)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // Unwrap layout tables into clean flow containers so emails don't render in narrow nested boxes
  html = html
    .replace(/<\/?(?:table|tbody|thead|tfoot|tr)[^>]*>/gi, '')
    .replace(/<td[^>]*>/gi, '<div>')
    .replace(/<\/td>/gi, '</div>')
    .replace(/<th[^>]*>/gi, '<div>')
    .replace(/<\/th>/gi, '</div>');

  // Remove common newsletter chrome lines (unsubscribe, view in browser, mailing address footers)
  html = html
    .replace(
      /<p[^>]*>\s*(?:<a[^>]*>)?\s*(?:view\s+(?:(?:this\s+)?(?:email|post)\s+)?in\s+(?:your\s+)?browser|read\s+in\s+app|open\s+in\s+browser|unsubscribe(?:\s+here)?|manage\s+(?:your\s+)?preferences|update\s+(?:your\s+)?preferences)\s*(?:<\/a>)?\s*<\/p>/gi,
      ''
    )
    .replace(
      /<div[^>]*>\s*(?:<a[^>]*>)?\s*(?:unsubscribe(?:\s+here)?|manage\s+(?:your\s+)?preferences|view\s+(?:(?:this\s+)?(?:email|post)\s+)?in\s+(?:your\s+)?browser)\s*(?:<\/a>)?\s*<\/div>/gi,
      ''
    );

  // Collapse empty wrapper divs
  html = html.replace(/<div>\s*<\/div>/gi, '').trim();

  return html;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatIssueDate(timestampMs: number, nowMs: number = Date.now()): string {
  if (!timestampMs || Number.isNaN(timestampMs)) return '';
  const date = new Date(timestampMs);
  const now = new Date(nowMs);

  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const startOfNow = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const dayDiff = Math.round((startOfNow - startOfDate) / (1000 * 60 * 60 * 24));

  if (dayDiff === 0) return 'Today';
  if (dayDiff === 1) return 'Yesterday';

  const sameYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

export function formatEstimatedReadingTime(minutes: number): string {
  const safeMinutes = Number.isFinite(minutes) ? Math.max(1, Math.round(minutes)) : 1;
  return `~${safeMinutes} min read`;
}
