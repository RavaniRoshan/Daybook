import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { Moon, RefreshCw, Sun } from 'lucide-react';
import { ArticleReaderView } from './components/ArticleReaderView';
import { DaybookLogoMark } from './components/DaybookArtwork';
import { ReadingQueueView } from './components/ReadingQueueView';
import { SignedOutLanding } from './components/SignedOutLanding';
import { WritersDiscoveryView } from './components/WritersDiscoveryView';
import {
  fetchNewsletterFeed,
  GmailAuthError,
} from './services/gmailApi';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from './services/gmailAuth';
import type {
  DiscoveredPublication,
  NewsletterIssue,
  QueueFilter,
  ReadingPreferences,
  WriterProfile,
} from './types/newsletter';
import {
  createCustomWriter,
  groupDiscoveredPublications,
} from './utils/newsletterClassifier';
import {
  loadIdSet,
  loadPreferences,
  loadWriters,
  saveIdSet,
  savePreferences,
  saveWriters,
} from './utils/readerStorage';

type WorkspaceTab = 'queue' | 'writers' | 'saved' | 'archived';

export default function App() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [writers, setWriters] = useState<WriterProfile[]>(() => loadWriters());
  const [readIds, setReadIds] = useState<Set<string>>(() => loadIdSet('readIds'));
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadIdSet('savedIds'));
  const [archivedIds, setArchivedIds] = useState<Set<string>>(() => loadIdSet('archivedIds'));
  const [preferences, setPreferences] = useState<ReadingPreferences>(() => loadPreferences());

  const [followedIssues, setFollowedIssues] = useState<NewsletterIssue[]>([]);
  const [discoveredIssues, setDiscoveredIssues] = useState<NewsletterIssue[]>([]);
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [syncProgress, setSyncProgress] = useState<{ loaded: number; total: number } | null>(null);
  const [feedError, setFeedError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('queue');
  const [selectedWriterId, setSelectedWriterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeIssueId, setActiveIssueId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.appDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    savePreferences(preferences);
  }, [preferences]);

  const syncFeed = useCallback(
    async (accessToken: string, writerList: WriterProfile[]) => {
      setIsLoadingFeed(true);
      setFeedError(null);
      setSyncProgress(null);

      try {
        const result = await fetchNewsletterFeed(
          accessToken,
          writerList,
          (loaded, total) => setSyncProgress({ loaded, total })
        );
        setFollowedIssues(result.followedIssues);
        setDiscoveredIssues(result.discoveredIssues);
      } catch (err) {
        if (err instanceof GmailAuthError) {
          clearAccessToken();
          setToken(null);
          setNeedsAuth(true);
          setAuthNotice(err.message);
        } else {
          setFeedError(
            err instanceof Error
              ? err.message
              : 'Unable to connect to Gmail right now.'
          );
        }
      } finally {
        setIsLoadingFeed(false);
        setSyncProgress(null);
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (token && !needsAuth) {
      syncFeed(token, writers);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, needsAuth, syncFeed]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes('popup')
          ? 'Sign-in pop-up was blocked or closed. Please allow pop-ups and try again.'
          : 'Sign-in was cancelled or could not complete. Please try again.';
      setAuthNotice(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setFollowedIssues([]);
    setDiscoveredIssues([]);
    setActiveIssueId(null);
    setToken(null);
    setUser(null);
    setNeedsAuth(true);
  };

  const handleOpenIssue = (issue: NewsletterIssue) => {
    setActiveIssueId(issue.id);
    setReadIds((prev) => {
      if (prev.has(issue.id)) return prev;
      const next = new Set(prev);
      next.add(issue.id);
      saveIdSet('readIds', next);
      return next;
    });
  };

  const handleToggleSave = (issueId: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(issueId)) next.delete(issueId);
      else next.add(issueId);
      saveIdSet('savedIds', next);
      return next;
    });
  };

  const handleToggleArchive = (issueId: string) => {
    setArchivedIds((prev) => {
      const next = new Set(prev);
      if (next.has(issueId)) next.delete(issueId);
      else next.add(issueId);
      saveIdSet('archivedIds', next);
      return next;
    });
  };

  const handleAddWriter = (nameOrEmail: string) => {
    const newWriter = createCustomWriter(nameOrEmail);
    const exists = writers.some(
      (w) =>
        w.id === newWriter.id ||
        w.name.toLowerCase() === newWriter.name.toLowerCase()
    );
    const next = exists
      ? writers.map((w) =>
          w.id === newWriter.id || w.name.toLowerCase() === newWriter.name.toLowerCase()
            ? { ...w, enabled: true, isIgnored: false }
            : w
        )
      : [...writers, newWriter];

    setWriters(next);
    saveWriters(next);
    if (token) {
      syncFeed(token, next);
    }
  };

  const handleToggleWriter = (writerId: string) => {
    const next = writers.map((w) =>
      w.id === writerId ? { ...w, enabled: !w.enabled } : w
    );
    setWriters(next);
    saveWriters(next);
  };

  const handleRemoveWriter = (writerId: string) => {
    const next = writers.filter((w) => w.id !== writerId);
    setWriters(next);
    saveWriters(next);
    if (selectedWriterId === writerId) {
      setSelectedWriterId('all');
    }
  };

  const handleFollowDiscovered = (pub: DiscoveredPublication) => {
    const newWriter: WriterProfile = {
      id: `writer-discovered-${pub.key.replace(/[^a-z0-9]+/g, '-')}`,
      name: pub.name,
      subtitle: pub.senderEmail,
      matchTerms: [pub.senderEmail.toLowerCase(), pub.name.toLowerCase()].filter(Boolean),
      gmailQuery: pub.senderEmail ? `from:${pub.senderEmail}` : `"${pub.name}"`,
      enabled: true,
      isCuratedDefault: false,
      sampleEmail: pub.senderEmail,
    };

    const next = [...writers.filter((w) => w.id !== newWriter.id), newWriter];
    setWriters(next);
    saveWriters(next);

    const promoted = discoveredIssues
      .filter((issue) => issue.senderEmail.toLowerCase() === pub.senderEmail.toLowerCase())
      .map((issue) => ({
        ...issue,
        writerId: newWriter.id,
        writerName: newWriter.name,
      }));
    if (promoted.length > 0) {
      setFollowedIssues((prev) =>
        [...prev, ...promoted].sort((a, b) => b.publishedAt - a.publishedAt)
      );
      setDiscoveredIssues((prev) =>
        prev.filter((issue) => issue.senderEmail.toLowerCase() !== pub.senderEmail.toLowerCase())
      );
    }

    if (token) {
      syncFeed(token, next);
    }
  };

  const handleIgnoreDiscovered = (pub: DiscoveredPublication) => {
    const ignoredProfile: WriterProfile = {
      id: `writer-ignored-${pub.key.replace(/[^a-z0-9]+/g, '-')}`,
      name: pub.name,
      matchTerms: [pub.senderEmail.toLowerCase()].filter(Boolean),
      gmailQuery: '',
      enabled: false,
      isIgnored: true,
    };

    const next = [...writers.filter((w) => w.id !== ignoredProfile.id), ignoredProfile];
    setWriters(next);
    saveWriters(next);
  };

  const activeFollowedIssues = useMemo(() => {
    const enabledIds = new Set(
      writers.filter((w) => w.enabled && !w.isIgnored).map((w) => w.id)
    );
    return followedIssues.filter((issue) => enabledIds.has(issue.writerId));
  }, [followedIssues, writers]);

  const discoveredPublications = useMemo(
    () => groupDiscoveredPublications(discoveredIssues, writers),
    [discoveredIssues, writers]
  );

  const unfollowedDiscoveryCount = useMemo(
    () => discoveredPublications.filter((p) => !p.isFollowed && !p.isIgnored).length,
    [discoveredPublications]
  );

  const writerCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const issue of followedIssues) {
      counts.set(issue.writerId, (counts.get(issue.writerId) || 0) + 1);
    }
    return counts;
  }, [followedIssues]);

  const activeIssue = useMemo(
    () => activeFollowedIssues.find((i) => i.id === activeIssueId) || null,
    [activeFollowedIssues, activeIssueId]
  );

  const activeIssueIndex = useMemo(
    () => (activeIssue ? activeFollowedIssues.findIndex((i) => i.id === activeIssue.id) : -1),
    [activeFollowedIssues, activeIssue]
  );

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-[#171717] dark:bg-[#121211] dark:text-[#F4F3F0]">
        <div className="flex items-center gap-3 text-sm text-[#6B6A67] dark:text-stone-400">
          <RefreshCw className="w-4 h-4 animate-spin text-[#3784F4]" aria-hidden="true" />
          <span>Preparing Daybook…</span>
        </div>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <SignedOutLanding
        onSignIn={handleLogin}
        isSigningIn={isLoggingIn}
        notice={authNotice}
      />
    );
  }

  if (activeIssue) {
    const hasPrev = activeIssueIndex > 0;
    const hasNext =
      activeIssueIndex >= 0 && activeIssueIndex < activeFollowedIssues.length - 1;

    return (
      <ArticleReaderView
        issue={activeIssue}
        isSaved={savedIds.has(activeIssue.id)}
        isArchived={archivedIds.has(activeIssue.id)}
        hasPrev={hasPrev}
        hasNext={hasNext}
        preferences={preferences}
        onClose={() => setActiveIssueId(null)}
        onToggleSave={() => handleToggleSave(activeIssue.id)}
        onArchiveAndNext={() => {
          if (!archivedIds.has(activeIssue.id)) {
            handleToggleArchive(activeIssue.id);
          }
          if (hasNext) {
            handleOpenIssue(activeFollowedIssues[activeIssueIndex + 1]);
          } else {
            setActiveIssueId(null);
          }
        }}
        onPrev={() => {
          if (hasPrev) handleOpenIssue(activeFollowedIssues[activeIssueIndex - 1]);
        }}
        onNext={() => {
          if (hasNext) handleOpenIssue(activeFollowedIssues[activeIssueIndex + 1]);
        }}
        onUpdatePreferences={setPreferences}
      />
    );
  }

  const queueFilter: QueueFilter =
    activeTab === 'saved' ? 'saved' : activeTab === 'archived' ? 'archived' : 'queue';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717] dark:bg-[#121211] dark:text-[#F4F3F0]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-[#EFEEEB] dark:border-stone-800 sticky top-0 z-30 bg-white/95 dark:bg-[#121211]/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setActiveTab('queue');
              setSelectedWriterId('all');
            }}
            className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#171717] dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <DaybookLogoMark className="w-6 h-6" />
            <span>Daybook</span>
          </button>

          <nav
            aria-label="Workspace"
            className="hidden sm:flex items-center gap-7 text-[15px] font-medium"
          >
            {(
              [
                { id: 'queue', label: 'Reading Queue' },
                { id: 'writers', label: 'Writers' },
                { id: 'saved', label: 'Saved' },
                { id: 'archived', label: 'Archive' },
              ] as Array<{ id: WorkspaceTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeTab === tab.id
                    ? 'text-[#171717] dark:text-white font-semibold'
                    : 'text-[#848281] hover:text-[#171717] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => token && syncFeed(token, writers)}
              disabled={isLoadingFeed}
              className="folio-btn inline-flex items-center gap-2 h-9 px-4 text-xs font-medium bg-[#171717] text-white dark:bg-white dark:text-[#171717] rounded-full whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoadingFeed ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isLoadingFeed ? 'Syncing…' : 'Sync Gmail'}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation strip */}
        <nav
          aria-label="Mobile workspace"
          className="sm:hidden flex items-center gap-5 px-6 py-2.5 border-t border-[#EFEEEB] dark:border-stone-800 overflow-x-auto text-xs font-medium"
        >
          {(
            [
              { id: 'queue', label: 'Reading Queue' },
              { id: 'writers', label: 'Writers' },
              { id: 'saved', label: 'Saved' },
              { id: 'archived', label: 'Archive' },
            ] as Array<{ id: WorkspaceTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'text-[#171717] dark:text-white font-semibold'
                  : 'text-[#848281]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        {activeTab === 'writers' ? (
          <WritersDiscoveryView
            writers={writers}
            discoveredPublications={discoveredPublications}
            writerCounts={writerCounts}
            onAddWriter={handleAddWriter}
            onToggleWriter={handleToggleWriter}
            onRemoveWriter={handleRemoveWriter}
            onFollowDiscovered={handleFollowDiscovered}
            onIgnoreDiscovered={handleIgnoreDiscovered}
          />
        ) : (
          <ReadingQueueView
            issues={activeFollowedIssues}
            discoveredCount={unfollowedDiscoveryCount}
            writers={writers}
            activeFilter={queueFilter}
            selectedWriterId={selectedWriterId}
            searchQuery={searchQuery}
            readIds={readIds}
            savedIds={savedIds}
            archivedIds={archivedIds}
            isLoading={isLoadingFeed}
            syncProgress={syncProgress}
            errorMessage={feedError}
            onSelectWriter={setSelectedWriterId}
            onSearchChange={setSearchQuery}
            onOpenIssue={handleOpenIssue}
            onToggleSave={handleToggleSave}
            onToggleArchive={handleToggleArchive}
            onRefresh={() => token && syncFeed(token, writers)}
            onReconnect={handleLogin}
            onOpenWriters={() => setActiveTab('writers')}
          />
        )}
      </main>

      {/* Quiet Workspace Footer */}
      <footer className="border-t border-[#EFEEEB] dark:border-stone-800 mt-12">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#848281]">
          <p className="truncate">
            Connected to Gmail as{' '}
            <span className="text-[#171717] dark:text-stone-200 font-medium">
              {user?.email || 'Google Account'}
            </span>
          </p>

          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setPreferences((prev) => ({
                  ...prev,
                  appDarkMode: !prev.appDarkMode,
                  surface: !prev.appDarkMode ? 'night' : 'paper',
                }))
              }
              className="inline-flex items-center gap-1.5 hover:text-[#171717] dark:hover:text-white transition-colors cursor-pointer"
            >
              {preferences.appDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Daylight</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Night</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="hover:text-[#171717] dark:hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer"
            >
              Sign out
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
