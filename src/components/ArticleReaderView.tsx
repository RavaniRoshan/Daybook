import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Archive,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Type,
} from 'lucide-react';
import type {
  NewsletterIssue,
  ReadingFontSize,
  ReadingPreferences,
  ReadingSurface,
} from '../types/newsletter';
import { getWriterBadge } from '../utils/writerAvatar';

interface ArticleReaderViewProps {
  issue: NewsletterIssue;
  isSaved: boolean;
  isArchived: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  preferences: ReadingPreferences;
  onClose: () => void;
  onToggleSave: () => void;
  onArchiveAndNext: () => void;
  onPrev: () => void;
  onNext: () => void;
  onUpdatePreferences: (next: ReadingPreferences) => void;
}

const SURFACE_CLASSES: Record<ReadingSurface, string> = {
  paper: 'bg-white text-[#171717]',
  sepia: 'bg-[#F8F5EE] text-[#2C241B]',
  night: 'bg-[#121211] text-[#EAE6DF]',
};

const FONT_SIZE_CLASSES: Record<ReadingFontSize, string> = {
  sm: 'text-[17px]',
  md: 'text-[19px]',
  lg: 'text-[21px]',
};

export const ArticleReaderView: React.FC<ArticleReaderViewProps> = ({
  issue,
  isSaved,
  isArchived,
  hasPrev,
  hasNext,
  preferences,
  onClose,
  onToggleSave,
  onArchiveAndNext,
  onPrev,
  onNext,
  onUpdatePreferences,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [zenMode, setZenMode] = useState(false);
  const [showTypeMenu, setShowTypeMenu] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setScrollProgress(0);
  }, [issue.id]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape') {
        if (showTypeMenu) setShowTypeMenu(false);
        else if (zenMode) setZenMode(false);
        else onClose();
      } else if (e.key === 'f' || e.key === 'F') {
        setZenMode((prev) => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        onToggleSave();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showTypeMenu, zenMode, hasPrev, hasNext, onClose, onToggleSave, onPrev, onNext]);

  const isNight = preferences.surface === 'night';
  const mutedText = isNight ? 'text-stone-400' : 'text-[#6B6A67]';
  const borderHairline = isNight ? 'border-stone-800' : 'border-[#EFEEEB]';
  const badge = getWriterBadge(issue.writerName);

  return (
    <div className={`min-h-screen transition-colors duration-200 ${SURFACE_CLASSES[preferences.surface]}`}>
      {/* Top Scroll Depth Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#3784F4] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Minimal Top Utility Bar */}
      <header
        className={`sticky top-0 z-40 border-b ${borderHairline} backdrop-blur-md transition-opacity duration-200 ${
          isNight ? 'bg-[#121211]/90' : preferences.surface === 'sepia' ? 'bg-[#F8F5EE]/90' : 'bg-white/90'
        } ${zenMode ? 'opacity-10 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'}`}
      >
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="folio-btn inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F4F0] dark:bg-stone-800 text-[#171717] dark:text-white text-sm font-medium cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Queue</span>
          </button>

          <div className="flex items-center gap-1.5 relative">
            <button
              type="button"
              onClick={() => setShowTypeMenu((prev) => !prev)}
              aria-expanded={showTypeMenu}
              aria-label="Reading typography and surface settings"
              className="p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              title="Typography & Paper"
            >
              <Type className="w-4 h-4" />
            </button>

            {showTypeMenu && (
              <div
                className={`absolute right-0 top-12 w-64 p-4 rounded-2xl border shadow-xl z-50 ${
                  isNight
                    ? 'bg-[#1C1B19] border-stone-700 text-[#EAE6DF]'
                    : 'bg-white border-[#E5E3DD] text-[#171717]'
                }`}
              >
                <p className="text-xs font-medium opacity-70 mb-2">Reading Surface</p>
                <div className="grid grid-cols-3 gap-1.5 mb-4">
                  {(['paper', 'sepia', 'night'] as ReadingSurface[]).map((surface) => (
                    <button
                      key={surface}
                      type="button"
                      onClick={() => onUpdatePreferences({ ...preferences, surface })}
                      className={`py-1.5 text-xs font-medium rounded-full border capitalize cursor-pointer ${
                        preferences.surface === surface
                          ? 'border-[#3784F4] bg-[#3784F4]/10 text-[#3784F4]'
                          : 'border-stone-400/30 opacity-80 hover:opacity-100'
                      }`}
                    >
                      {surface}
                    </button>
                  ))}
                </div>

                <p className="text-xs font-medium opacity-70 mb-2">Text Size</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'sm', label: 'Compact' },
                      { id: 'md', label: 'Standard' },
                      { id: 'lg', label: 'Large' },
                    ] as Array<{ id: ReadingFontSize; label: string }>
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdatePreferences({ ...preferences, fontSize: opt.id })}
                      className={`py-1.5 text-xs font-medium rounded-full border cursor-pointer ${
                        preferences.fontSize === opt.id
                          ? 'border-[#3784F4] bg-[#3784F4]/10 text-[#3784F4]'
                          : 'border-stone-400/30 opacity-80 hover:opacity-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleSave}
              aria-label={isSaved ? 'Remove from saved' : 'Save issue'}
              className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                isSaved ? 'text-[#3784F4] bg-[#3784F4]/10' : 'hover:bg-black/5 dark:hover:bg-white/10'
              }`}
              title={isSaved ? 'Saved' : 'Save (S)'}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>

            <button
              type="button"
              onClick={onArchiveAndNext}
              aria-label={isArchived ? 'Archived' : 'Archive issue'}
              className="p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              title={isArchived ? 'Archived' : 'Archive & Continue'}
            >
              <Archive className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setZenMode((prev) => !prev)}
              aria-label={zenMode ? 'Exit focus mode' : 'Enter focus mode'}
              className="p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              title={zenMode ? 'Exit Focus Mode (F)' : 'Focus Mode (F)'}
            >
              {zenMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Distraction-Free Editorial Column */}
      <main className="max-w-[68ch] mx-auto px-6 py-12 sm:py-16">
        <header className={`pb-8 mb-10 border-b ${borderHairline}`}>
          <div className={`flex flex-wrap items-center gap-2.5 text-xs mb-5 ${mutedText}`}>
            <span
              className={`w-7 h-7 rounded-full ${badge.bgClass} ${badge.textClass} text-[11px] font-semibold inline-flex items-center justify-center shrink-0`}
              aria-hidden="true"
            >
              {badge.initials}
            </span>
            <span className="font-semibold text-current">{issue.writerName}</span>
            {issue.senderName && issue.senderName !== issue.writerName && (
              <>
                <span aria-hidden="true">·</span>
                <span>{issue.senderName}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{issue.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{issue.readingTimeMinutes} min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.025em] text-balance">
            {issue.subject}
          </h1>
        </header>

        <article
          className={`folio-prose ${FONT_SIZE_CLASSES[preferences.fontSize]}`}
          dangerouslySetInnerHTML={{
            __html:
              issue.cleanedHtml ||
              `<p>${issue.plainText || issue.snippet || 'No readable text found in this email.'}</p>`,
          }}
        />

        {/* Editorial End-Mark & Navigation */}
        <footer className={`mt-16 pt-10 border-t ${borderHairline}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className={`text-xs font-medium tracking-wide mb-1 ${mutedText}`}>
                End of issue
              </p>
              <p className="text-base font-medium">
                {issue.writerName} · {issue.publishedLabel}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!isArchived && (
                <button
                  type="button"
                  onClick={onArchiveAndNext}
                  className="folio-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>{hasNext ? 'Finish & Next Issue' : 'Finish & Archive'}</span>
                </button>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous issue"
                  className={`p-2.5 rounded-full border ${borderHairline} disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next issue"
                  className={`p-2.5 rounded-full border ${borderHairline} disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};
