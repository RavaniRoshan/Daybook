export interface WriterBadgeStyle {
  initials: string;
  bgClass: string;
  textClass: string;
}

const PALETTE: Array<{ bgClass: string; textClass: string }> = [
  { bgClass: 'bg-[#3784F4]', textClass: 'text-white' },
  { bgClass: 'bg-[#17C964]', textClass: 'text-white' },
  { bgClass: 'bg-[#7C5CFA]', textClass: 'text-white' },
  { bgClass: 'bg-[#FF7A1A]', textClass: 'text-white' },
  { bgClass: 'bg-[#EC4899]', textClass: 'text-white' },
];

export function getWriterBadge(name: string): WriterBadgeStyle {
  const clean = (name || 'Newsletter').trim();
  const lower = clean.toLowerCase();

  const words = clean.split(/\s+/).filter(Boolean);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : clean.slice(0, 2).toUpperCase();

  if (lower.includes('brain food') || lower.includes('farnam')) {
    return { initials: 'BF', bgClass: 'bg-[#FF4D4F]', textClass: 'text-white' };
  }
  if (lower.includes('james clear') || lower.includes('3-2-1')) {
    return { initials: 'JC', bgClass: 'bg-[#F5B442]', textClass: 'text-[#171717]' };
  }
  if (lower.includes('cobly')) {
    return { initials: 'CO', bgClass: 'bg-[#FF7A1A]', textClass: 'text-white' };
  }

  let hash = 0;
  for (let i = 0; i < lower.length; i++) {
    hash = (hash * 31 + lower.charCodeAt(i)) >>> 0;
  }
  const color = PALETTE[hash % PALETTE.length];
  return { initials, ...color };
}
