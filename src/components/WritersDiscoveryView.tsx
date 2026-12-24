import React, { useState } from 'react';
import { EyeOff, Plus, Trash2 } from 'lucide-react';
import type { DiscoveredPublication, WriterProfile } from '../types/newsletter';
import { formatIssueDate } from '../utils/htmlCleaner';
import { getWriterBadge } from '../utils/writerAvatar';

interface WritersDiscoveryViewProps {
  writers: WriterProfile[];
  discoveredPublications: DiscoveredPublication[];
  writerCounts: Map<string, number>;
  onAddWriter: (nameOrEmail: string) => void;
  onToggleWriter: (writerId: string) => void;
  onRemoveWriter: (writerId: string) => void;
  onFollowDiscovered: (pub: DiscoveredPublication) => void;
  onIgnoreDiscovered: (pub: DiscoveredPublication) => void;
}

export const WritersDiscoveryView: React.FC<WritersDiscoveryViewProps> = ({
  writers,
  discoveredPublications,
  writerCounts,
  onAddWriter,
  onToggleWriter,
  onRemoveWriter,
  onFollowDiscovered,
  onIgnoreDiscovered,
}) => {
  const [newWriterInput, setNewWriterInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const followedWriters = writers.filter((w) => !w.isIgnored);
  const unfollowedDiscoveries = discoveredPublications.filter(
    (pub) => !pub.isFollowed && !pub.isIgnored
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newWriterInput.trim();
    if (!trimmed) {
      setValidationError('Enter a writer name, newsletter title, or sender email.');
      return;
    }
    setValidationError(null);
    onAddWriter(trimmed);
    setNewWriterInput('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12 space-y-10 sm:space-y-12">
      {/* Header + Add Writer Tactile Card */}
      <section className="p-5 sm:p-9 rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19]">
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717] dark:text-white">
          Curated Writers &amp; Discovery
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#6B6A67] dark:text-stone-300 max-w-2xl leading-relaxed">
          Choose which writers and readable publications appear in your Reading Queue. Receipts,
          alerts, and promotional noise stay out.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 max-w-xl" noValidate>
          <label
            htmlFor="add-writer-input"
            className="block text-xs font-medium text-[#6B6A67] dark:text-stone-400 mb-2"
          >
            Follow a writer, newsletter title, or sender domain
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="add-writer-input"
              type="text"
              value={newWriterInput}
              onChange={(e) => {
                setNewWriterInput(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="e.g. Stratechery, Wait But Why, or author@domain.com"
              className="flex-1 min-w-0 px-4 py-2.5 min-h-[44px] text-sm bg-white dark:bg-[#141311] border border-[#E5E3DD] dark:border-stone-700 rounded-full text-[#171717] dark:text-white placeholder:text-[#848281] focus:outline-none focus:border-[#3784F4]"
            />
            <button
              type="submit"
              className="folio-btn w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Follow Writer</span>
            </button>
          </div>
          {validationError && (
            <p role="alert" className="mt-2 text-xs text-red-600 dark:text-red-400 pl-2">
              {validationError}
            </p>
          )}
        </form>
      </section>

      {/* Followed Writers List */}
      <section>
        <div className="flex items-baseline justify-between mb-4 px-1">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#171717] dark:text-white">
            Followed Publications
          </h2>
          <span className="text-xs font-medium text-[#848281] tabular-nums">
            {followedWriters.filter((w) => w.enabled).length} active
          </span>
        </div>

        <div className="space-y-3">
          {followedWriters.map((writer) => {
            const count = writerCounts.get(writer.id) || 0;
            const badge = getWriterBadge(writer.name);
            return (
              <div
                key={writer.id}
                className="p-4 sm:p-5 rounded-[22px] bg-[#F7F6F3] dark:bg-[#1C1B19] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-full ${badge.bgClass} ${badge.textClass} text-xs font-semibold inline-flex items-center justify-center shrink-0`}
                    aria-hidden="true"
                  >
                    {badge.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-base font-semibold text-[#171717] dark:text-white truncate">
                        {writer.name}
                      </h3>
                      <span className="text-xs text-[#848281] tabular-nums shrink-0">
                        · {count} {count === 1 ? 'issue' : 'issues'}
                      </span>
                    </div>
                    {writer.subtitle && (
                      <p className="text-xs text-[#6B6A67] dark:text-stone-400 mt-0.5">
                        {writer.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleWriter(writer.id)}
                    aria-pressed={writer.enabled}
                    className={`folio-btn min-h-[40px] px-4 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      writer.enabled
                        ? 'bg-[#17C964] text-white'
                        : 'bg-white dark:bg-[#141311] text-[#6B6A67] dark:text-stone-300 border border-[#E5E3DD] dark:border-stone-700'
                    }`}
                  >
                    {writer.enabled ? 'Following' : 'Paused'}
                  </button>

                  {!writer.isCuratedDefault && (
                    <button
                      type="button"
                      onClick={() => onRemoveWriter(writer.id)}
                      aria-label={`Remove ${writer.name}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-[#848281] hover:text-red-600 dark:hover:text-red-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Discovered Readable Newsletters */}
      <section>
        <div className="mb-4 px-1">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#171717] dark:text-white">
            Discovered Readable Newsletters
          </h2>
          <p className="mt-1 text-sm text-[#6B6A67] dark:text-stone-400">
            Long-form essays and digests spotted in your Gmail that are not yet in your Reading
            Queue.
          </p>
        </div>

        {unfollowedDiscoveries.length === 0 ? (
          <div className="p-8 rounded-[24px] bg-[#F7F6F3] dark:bg-[#1C1B19] text-sm text-[#6B6A67] dark:text-stone-400">
            No additional unfollowed newsletters were detected in your recent Gmail scan. Use the
            form above to follow any writer by name or email domain.
          </div>
        ) : (
          <div className="space-y-3">
            {unfollowedDiscoveries.map((pub) => {
              const badge = getWriterBadge(pub.name);
              return (
                <div
                  key={pub.key}
                  className="p-4 sm:p-5 rounded-[22px] bg-[#F7F6F3] dark:bg-[#1C1B19] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-full ${badge.bgClass} ${badge.textClass} text-xs font-semibold inline-flex items-center justify-center shrink-0 mt-0.5`}
                      aria-hidden="true"
                    >
                      {badge.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#848281] mb-1">
                        <span className="truncate max-w-full">{pub.senderEmail}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">
                          {pub.issueCount} {pub.issueCount === 1 ? 'issue' : 'issues'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">
                          ~{Math.max(1, Math.round(pub.avgWordCount / 220))} min avg
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{formatIssueDate(pub.latestDate)}</span>
                      </div>
                      <h3 className="text-base font-semibold text-[#171717] dark:text-white">
                        {pub.name}
                      </h3>
                      <p className="text-sm text-[#6B6A67] dark:text-stone-300 truncate mt-0.5">
                        Latest: {pub.latestSubject}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onFollowDiscovered(pub)}
                      className="folio-btn min-h-[40px] inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Follow</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onIgnoreDiscovered(pub)}
                      aria-label={`Hide ${pub.name}`}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full text-[#848281] hover:text-[#171717] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      title="Ignore this sender"
                    >
                      <EyeOff className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
