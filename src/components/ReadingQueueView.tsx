import React, { useMemo } from 'react';
import { Archive, Bookmark, BookOpen, Check, Clock, RefreshCw, Search } from 'lucide-react';
import type { NewsletterIssue, QueueFilter, WriterProfile } from '../types/newsletter';
import { formatEstimatedReadingTime } from '../utils/htmlCleaner';
import { getWriterBadge } from '../utils/writerAvatar';

interface ReadingQueueViewProps {
  issues: NewsletterIssue[];
  discoveredCount: number;
  writers: WriterProfile[];
  activeFilter: QueueFilter;
  selectedWriterId: string;
  searchQuery: string;
  readIds: Set<string>;
  savedIds: Set<string>;
  archivedIds: Set<string>;
  isLoading: boolean;
  syncProgress: { loaded: number; total: number } | null;
  errorMessage: string | null;
  onSelectWriter: (writerId: string) => void;
  onSearchChange: (query: string) => void;
  onOpenIssue: (issue: NewsletterIssue) => void;
  onToggleSave: (issueId: string) => void;
  onToggleArchive: (issueId: string) => void;
  onRefresh: () => void;
  onReconnect: () => void;
  onOpenWriters: () => void;
}

export const ReadingQueueView: React.FC<ReadingQueueViewProps> = ({
  issues,
  discoveredCount,
  writers,
  activeFilter,
  selectedWriterId,
  searchQuery,
  readIds,
  savedIds,
  archivedIds,
  isLoading,
  syncProgress,
  errorMessage,
  onSelectWriter,
  onSearchChange,
  onOpenIssue,
  onToggleSave,
  onToggleArchive,
  onRefresh,
  onReconnect,
  onOpenWriters,
}) => {
  const followedWriters = useMemo(
    () => writers.filter((w) => w.enabled && !w.isIgnored),
    [writers]
  );

  const filteredIssues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return issues.filter((issue) => {
      const isArchived = archivedIds.has(issue.id);
      const isSaved = savedIds.has(issue.id);

      if (activeFilter === 'queue' && isArchived) return false;
      if (activeFilter === 'saved' && !isSaved) return false;
      if (activeFilter === 'archived' && !isArchived) return false;

      if (selectedWriterId !== 'all' && issue.writerId !== selectedWriterId) {
        return false;
      }

      if (query) {
        const hay = `${issue.subject} ${issue.writerName} ${issue.senderName} ${issue.excerpt}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      return true;
    });
  }, [issues, archivedIds, savedIds, activeFilter, selectedWriterId, searchQuery]);

  const writerIssueCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const issue of issues) {
      if (activeFilter === 'queue' && archivedIds.has(issue.id)) continue;
      if (activeFilter === 'saved' && !savedIds.has(issue.id)) continue;
      if (activeFilter === 'archived' && !archivedIds.has(issue.id)) continue;
      counts.set(issue.writerId, (counts.get(issue.writerId) || 0) + 1);
    }
    return counts;
  }, [issues, activeFilter, archivedIds, savedIds]);

  const leadIssue = activeFilter === 'queue' && !searchQuery.trim() ? filteredIssues[0] : null;
  const listIssues = leadIssue ? filteredIssues.slice(1) : filteredIssues;

  const totalEstimatedMinutes = useMemo(
    () =>
      filteredIssues.reduce(
        (sum, issue) => sum + Math.max(1, Math.round(issue.readingTimeMinutes || 1)),
        0
      ),
    [filteredIssues]
  );

  const sectionHeading =
    activeFilter === 'queue'
      ? 'Reading Queue'
      : activeFilter === 'saved'
      ? 'Saved Issues'
      : activeFilter === 'archived'
      ? 'Archive'
      : 'All Collected Issues';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 sm:pb-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717] dark:text-white">
            {sectionHeading}
          </h1>
          <p className="mt-1.5 text-sm text-[#6B6A67] dark:text-stone-400">
            <span className="tabular-nums">{filteredIssues.length}</span>{' '}
            {filteredIssues.length === 1 ? 'readable issue' : 'readable issues'}
            {totalEstimatedMinutes > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">~{totalEstimatedMinutes} min total</span>
              </>
            )}
            {discoveredCount > 0 && (
              <>
                <span aria-hidden="true"> · </span>
                <button
                  type="button"
                  onClick={onOpenWriters}
                  className="text-[#3784F4] hover:underline underline-offset-4 cursor-pointer font-medium"
                >
                  {discoveredCount} new{' '}
                  {discoveredCount === 1 ? 'newsletter' : 'newsletters'} spotted in Gmail
                </button>
              </>
            )}
          </p>
        </div>

        {/* Soft Tactile Search Input */}
        <div className="relative w-full sm:w-64">
          <label htmlFor="queue-search" className="sr-only">
            Search newsletters
          </label>
          <Search
            className="w-4 h-4 text-[#848281] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="queue-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search issues or writers…"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F6F4F0] dark:bg-[#1C1B19] border border-transparent rounded-full text-[#171717] dark:text-white placeholder:text-[#848281] focus:outline-none focus:bg-white dark:focus:bg-[#141311] focus:border-[#D6CFC2] dark:focus:border-stone-700 transition-colors"
          />
        </div>
      </div>

      {/* Tactile Writer Filter Track */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-[#EFEEEB] dark:border-stone-800">
        <div className="overflow-x-auto max-w-full">
          <div
            role="tablist"
            aria-label="Filter by writer"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F6F4F0] dark:bg-[#1C1B19]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedWriterId === 'all'}
              onClick={() => onSelectWriter('all')}
              className={`px-4 py-2 text-xs font-medium rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedWriterId === 'all'
                  ? 'bg-white text-[#171717] shadow-sm dark:bg-[#2A2926] dark:text-white'
                  : 'text-[#6B6A67] dark:text-stone-300 hover:text-[#171717] dark:hover:text-white'
              }`}
            >
              All Writers
            </button>

            {followedWriters.map((writer) => {
              const count = writerIssueCounts.get(writer.id) || 0;
              const active = selectedWriterId === writer.id;
              return (
                <button
                  key={writer.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectWriter(writer.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#171717] shadow-sm dark:bg-[#2A2926] dark:text-white'
                      : 'text-[#6B6A67] dark:text-stone-300 hover:text-[#171717] dark:hover:text-white'
                  }`}
                >
                  {writer.name}
                  {count > 0 && (
                    <span className="ml-1.5 opacity-60 tabular-nums">{count}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWriters}
          className="self-start sm:self-auto px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#3784F4] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Manage Writers
        </button>
      </div>

      {/* Error State */}
      {errorMessage && (
        <div
          role="alert"
          className="my-6 p-5 rounded-[24px] bg-[#F7F6F3] dark:bg-[#1C1B19] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-sm font-semibold text-[#171717] dark:text-white">
              Could not refresh your reading queue
            </p>
            <p className="text-sm text-[#6B6A67] dark:text-stone-300 mt-0.5">{errorMessage}</p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              className="folio-btn px-4 py-2 text-xs font-medium bg-white dark:bg-stone-800 text-[#171717] dark:text-white rounded-full border border-[#E5E3DD] dark:border-stone-700 cursor-pointer"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={onReconnect}
              className="folio-btn px-4 py-2 text-xs font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer"
            >
              Reconnect Gmail
            </button>
          </div>
        </div>
      )}

      {/* Loading Skeletons */}
      {isLoading && issues.length === 0 && (
        <div className="py-10 space-y-5" aria-live="polite">
          <div className="flex items-center gap-3 text-sm text-[#6B6A67] dark:text-stone-400">
            <RefreshCw className="w-4 h-4 animate-spin text-[#3784F4]" aria-hidden="true" />
            <span>
              {syncProgress && syncProgress.total > 0
                ? `Gathering readable newsletters (${syncProgress.loaded} of ${syncProgress.total})…`
                : 'Scanning your Gmail inbox for readable newsletters…'}
            </span>
          </div>

          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="p-7 rounded-[24px] bg-[#F7F6F3] dark:bg-[#1C1B19] animate-pulse"
            >
              <div className="h-3 w-36 bg-stone-200 dark:bg-stone-800 rounded-full mb-4" />
              <div className="h-6 w-3/4 bg-stone-200 dark:bg-stone-800 rounded-full mb-3" />
              <div className="h-4 w-full bg-stone-200/70 dark:bg-stone-800/70 rounded-full mb-2" />
              <div className="h-4 w-2/3 bg-stone-200/70 dark:bg-stone-800/70 rounded-full" />
            </div>
          ))}
        </div>
      )}

      {/* Real Empty State */}
      {!isLoading && filteredIssues.length === 0 && !errorMessage && (
        <div className="my-8 sm:my-10 p-6 sm:p-12 rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] text-center max-w-lg mx-auto">
          <div className="w-12 h-12 rounded-full bg-white dark:bg-[#121211] flex items-center justify-center mx-auto mb-4 text-[#3784F4] shadow-sm">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#171717] dark:text-white">
            {activeFilter === 'saved'
              ? 'No saved issues yet'
              : activeFilter === 'archived'
              ? 'Your archive is empty'
              : searchQuery.trim()
              ? 'No matching issues found'
              : 'Your reading queue is clear'}
          </h2>
          <p className="mt-2 text-sm text-[#6B6A67] dark:text-stone-300 leading-relaxed">
            {searchQuery.trim()
              ? 'Try clearing your search or switching to All Writers.'
              : activeFilter === 'queue'
              ? 'No recent unread issues from your followed writers were found in Gmail. You can discover other readable newsletters from your inbox or add a specific writer.'
              : 'Bookmark or archive issues as you read to organize them here.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {searchQuery.trim() ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="folio-btn min-h-[42px] px-5 py-2.5 text-sm font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer"
              >
                Clear Search
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenWriters}
                  className="folio-btn min-h-[42px] px-5 py-2.5 text-sm font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer"
                >
                  Discover &amp; Add Writers
                </button>
                <button
                  type="button"
                  onClick={onRefresh}
                  className="folio-btn min-h-[42px] px-5 py-2.5 text-sm font-medium bg-white dark:bg-stone-800 text-[#171717] dark:text-white rounded-full border border-[#E5E3DD] dark:border-stone-700 cursor-pointer"
                >
                  Sync Gmail
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Lead Story Card (Family-Inspired Tactile Rounded-3xl Showcase) */}
      {leadIssue && (
        <article className="mt-6 sm:mt-8 p-5 sm:p-10 rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19]">
          {(() => {
            const badge = getWriterBadge(leadIssue.writerName);
            const readingLabel = formatEstimatedReadingTime(leadIssue.readingTimeMinutes);
            return (
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-full ${badge.bgClass} ${badge.textClass} text-xs font-semibold inline-flex items-center justify-center shrink-0`}
                    aria-hidden="true"
                  >
                    {badge.initials}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6A67] dark:text-stone-400">
                    <span className="font-semibold text-[#171717] dark:text-white">
                      {leadIssue.writerName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadIssue.publishedLabel}</span>
                    {readIds.has(leadIssue.id) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Read</span>
                      </>
                    )}
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6A67] dark:text-stone-300 tabular-nums shrink-0"
                  title={
                    leadIssue.wordCount > 0
                      ? `${leadIssue.wordCount.toLocaleString()} words · Estimated reading time`
                      : 'Estimated reading time'
                  }
                  aria-label={`Estimated reading time: ${leadIssue.readingTimeMinutes} ${
                    leadIssue.readingTimeMinutes === 1 ? 'minute' : 'minutes'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-[#848281]" aria-hidden="true" />
                  <span>{readingLabel}</span>
                </span>
              </div>
            );
          })()}

          <h2 className="text-xl sm:text-4xl font-semibold leading-[1.16] sm:leading-[1.14] tracking-[-0.025em] text-[#171717] dark:text-white text-balance max-w-3xl">
            <button
              type="button"
              onClick={() => onOpenIssue(leadIssue)}
              className="text-left hover:text-[#3784F4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3784F4]"
            >
              {leadIssue.subject}
            </button>
          </h2>

          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#474645] dark:text-stone-300 max-w-2xl">
            {leadIssue.excerpt}
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onOpenIssue(leadIssue)}
              className="folio-btn min-h-[42px] px-5 py-2.5 text-sm font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer"
            >
              Read Issue
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(leadIssue.id)}
              aria-label={
                savedIds.has(leadIssue.id)
                  ? `Remove '${leadIssue.subject}' from saved`
                  : `Save '${leadIssue.subject}'`
              }
              className="folio-btn min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-white dark:bg-[#141311] text-[#171717] dark:text-stone-200 rounded-full border border-[#E5E3DD] dark:border-stone-800 cursor-pointer"
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={savedIds.has(leadIssue.id) ? 'currentColor' : 'none'}
              />
              <span>{savedIds.has(leadIssue.id) ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleArchive(leadIssue.id)}
              aria-label={`Archive '${leadIssue.subject}' from queue`}
              className="folio-btn min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#6B6A67] dark:text-stone-400 hover:text-[#171717] dark:hover:text-white rounded-full cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Archive</span>
            </button>
          </div>
        </article>
      )}

      {/* Magazine Index List */}
      {listIssues.length > 0 && (
        <div className="mt-6 space-y-2">
          {listIssues.map((issue) => {
            const isRead = readIds.has(issue.id);
            const isSaved = savedIds.has(issue.id);
            const isArchived = archivedIds.has(issue.id);
            const badge = getWriterBadge(issue.writerName);

            return (
              <article
                key={issue.id}
                className="p-4 sm:p-6 rounded-[24px] hover:bg-[#F7F6F3] dark:hover:bg-[#1C1B19] transition-colors group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="min-w-0 flex-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#6B6A67] dark:text-stone-400 mb-2.5">
                      <span
                        className={`w-6 h-6 rounded-full ${badge.bgClass} ${badge.textClass} text-[10px] font-semibold inline-flex items-center justify-center shrink-0`}
                        aria-hidden="true"
                      >
                        {badge.initials}
                      </span>
                      <span className="font-semibold text-[#171717] dark:text-stone-200">
                        {issue.writerName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{issue.publishedLabel}</span>
                      {isRead && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#17C964] font-medium">
                            <Check className="w-3 h-3" aria-hidden="true" />
                            Read
                          </span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`text-xl sm:text-[1.35rem] font-semibold leading-snug tracking-[-0.015em] text-balance ${
                        isRead
                          ? 'text-[#6B6A67] dark:text-stone-400'
                          : 'text-[#171717] dark:text-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenIssue(issue)}
                        className="text-left hover:text-[#3784F4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3784F4]"
                      >
                        {issue.subject}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#6B6A67] dark:text-stone-300 line-clamp-2">
                      {issue.excerpt}
                    </p>
                  </div>

                  {/* Estimated reading time + quiet rounded row controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 sm:pt-1">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6A67] dark:text-stone-300 tabular-nums whitespace-nowrap"
                      title={
                        issue.wordCount > 0
                          ? `${issue.wordCount.toLocaleString()} words · Estimated reading time`
                          : 'Estimated reading time'
                      }
                      aria-label={`Estimated reading time: ${issue.readingTimeMinutes} ${
                        issue.readingTimeMinutes === 1 ? 'minute' : 'minutes'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 text-[#848281]" aria-hidden="true" />
                      <span>{formatEstimatedReadingTime(issue.readingTimeMinutes)}</span>
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleSave(issue.id)}
                        aria-label={
                          isSaved
                            ? `Remove '${issue.subject}' from saved`
                            : `Save '${issue.subject}'`
                        }
                        className={`min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                          isSaved
                            ? 'text-[#3784F4] bg-[#3784F4]/10'
                            : 'text-[#848281] hover:text-[#171717] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                        title={isSaved ? 'Saved' : 'Save for later'}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleArchive(issue.id)}
                        aria-label={
                          isArchived
                            ? `Restore '${issue.subject}' to queue`
                            : `Archive '${issue.subject}'`
                        }
                        className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-[#848281] hover:text-[#171717] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        title={isArchived ? 'Move back to queue' : 'Archive from queue'}
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
