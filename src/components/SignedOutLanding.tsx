import React, { useState } from 'react';
import {
  Archive,
  Bookmark,
  BookOpen,
  Check,
  Compass,
  Filter,
  Mail,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DaybookLogoMark,
  HeroEditorialLeftArtwork,
  HeroEditorialRightArtwork,
  MorningDeskCtaArtwork,
  PrivacySealArtwork,
} from './DaybookArtwork';
import { GoogleSignInButton } from './GoogleSignInButton';

interface SignedOutLandingProps {
  onSignIn: () => void;
  isSigningIn: boolean;
  notice: string | null;
}

const WORKFLOW_STEPS = [
  {
    id: 'connect',
    title: 'Connect Gmail',
    desc: 'Grant read-only access so Daybook can spot subscribed newsletters without touching your mail.',
    bg: 'bg-[#3784F4]',
    icon: Mail,
    previewTitle: 'Read-only scan active',
    previewDetail: 'Scans List-Unsubscribe headers and your chosen writers in seconds.',
  },
  {
    id: 'curate',
    title: 'Curate Writers',
    desc: 'Start with Brain Food, James Clear, and COBLY, then follow other writers you enjoy.',
    bg: 'bg-[#FF7A1A]',
    icon: Bookmark,
    previewTitle: 'Followed: Brain Food, James Clear, COBLY',
    previewDetail: 'Receipts, order updates, and one-time codes never enter your queue.',
  },
  {
    id: 'strip',
    title: 'Strip Clutter',
    desc: 'Removes 1x1 tracking pixels, hidden preheaders, and nested tables before you read.',
    bg: 'bg-[#7C5CFA]',
    icon: Sparkles,
    previewTitle: 'Distraction-free prose extracted',
    previewDetail: 'Clean 68-character book column with zero email banners or footer noise.',
  },
  {
    id: 'archive',
    title: 'Calm Queue',
    desc: 'Read at your own pace, save favorites, and clear finished issues from your edition.',
    bg: 'bg-[#17C964]',
    icon: Archive,
    previewTitle: 'Morning edition ready',
    previewDetail: 'Keyboard shortcuts (J/K, S, F) let you read without lifting your hands.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How does Daybook pick readable newsletters?',
    a: 'Daybook starts with thoughtful writers like Brain Food, James Clear, and COBLY, then checks newsletter headers and reading length while filtering out receipts, verification codes, and shipping alerts.',
  },
  {
    q: 'Can I add writers beyond the defaults?',
    a: 'Yes. Inside the Writers tab, you can follow any author, newsletter title, or sender domain, or adopt other readable digests Daybook discovers in your Gmail inbox.',
  },
  {
    q: 'Does Daybook ever modify or delete my Gmail messages?',
    a: 'Never. Daybook requests strictly read-only Gmail access and keeps your reading progress, bookmarks, and queue archive local to your browser.',
  },
  {
    q: 'How are tracking pixels and clutter removed?',
    a: 'Every issue passes through a sanitizer that strips 1x1 open trackers, hidden preheader blocks, layout tables, and noisy unsubscribe footers before rendering clean serif prose.',
  },
];

type PreviewSurface = 'paper' | 'sepia' | 'night';

export const SignedOutLanding: React.FC<SignedOutLandingProps> = ({
  onSignIn,
  isSigningIn,
  notice,
}) => {
  const [activeStepId, setActiveStepId] = useState<string>('connect');
  const [previewSurface, setPreviewSurface] = useState<PreviewSurface>('paper');
  const [cleanerView, setCleanerView] = useState<'clean' | 'raw'>('clean');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeStep =
    WORKFLOW_STEPS.find((s) => s.id === activeStepId) || WORKFLOW_STEPS[0];

  const surfaceCardStyles: Record<PreviewSurface, string> = {
    paper: 'bg-white text-[#171717] border-[#E8E4DA]',
    sepia: 'bg-[#F8F4EA] text-[#2C241B] border-[#E3DAC6]',
    night: 'bg-[#171614] text-[#EAE6DF] border-stone-800',
  };

  return (
    <div className="min-h-screen bg-white text-[#171717] dark:bg-[#121211] dark:text-[#F4F3F0] overflow-x-hidden">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="max-w-5xl mx-auto px-6 h-24 flex items-center justify-between gap-8 relative z-20">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#171717] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3784F4]"
        >
          <DaybookLogoMark className="w-6 h-6" />
          <span>Daybook</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#474645] dark:text-stone-300"
        >
          <a
            href="#workflow"
            className="hover:text-[#171717] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Workflow
          </a>
          <a
            href="#editions"
            className="hover:text-[#171717] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Editions
          </a>
          <a
            href="#privacy"
            className="hover:text-[#171717] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Privacy
          </a>
          <a
            href="#faqs"
            className="hover:text-[#171717] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            FAQs
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onSignIn}
            disabled={isSigningIn}
            className="folio-btn h-9 px-4 rounded-full bg-[#171717] text-white dark:bg-white dark:text-[#171717] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {isSigningIn ? 'Connecting…' : 'Connect Gmail'}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Purpose-Built Editorial Hero with Custom Reading Desk Artwork */}
        <section
          className="relative pt-10 pb-24 lg:pt-16 lg:pb-32 overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 60% at 50% 30%, rgba(246, 244, 238, 0.72), transparent)',
          }}
        >
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -left-16 xl:-left-4 top-2 w-[320px] xl:w-[370px]"
          >
            <HeroEditorialLeftArtwork />
          </div>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -right-16 xl:-right-4 top-2 w-[320px] xl:w-[370px]"
          >
            <HeroEditorialRightArtwork />
          </div>

          <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
            <h1 className="text-[2.75rem] sm:text-[3.75rem] lg:text-[4.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#171717] dark:text-white text-balance">
              <span className="folio-word-in" style={{ animationDelay: '0ms' }}>
                Your
              </span>{' '}
              <span className="folio-word-in" style={{ animationDelay: '65ms' }}>
                favorite
              </span>{' '}
              <span className="folio-word-in" style={{ animationDelay: '130ms' }}>
                newsletters,
              </span>{' '}
              <span className="folio-word-in" style={{ animationDelay: '195ms' }}>
                read calmly.
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] font-medium text-[#474645] dark:text-stone-300 max-w-xl mx-auto text-balance">
              Connect Gmail with read-only access to gather Brain Food, James Clear, COBLY, and
              other readable writers—free of inbox noise.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <GoogleSignInButton
                onClick={onSignIn}
                isLoading={isSigningIn}
                label="Sign in with Google"
              />
              <a
                href="#workflow"
                className="folio-btn h-12 px-6 rounded-full bg-[#F6F4F0] text-[#171717] dark:bg-stone-800 dark:text-white text-[15px] font-medium inline-flex items-center justify-center whitespace-nowrap"
              >
                See How It Reads
              </a>
            </div>

            {notice && (
              <div
                role="alert"
                className="mt-6 p-4 rounded-2xl bg-[#F7F6F3] dark:bg-stone-900 border border-[#E8E5DE] dark:border-stone-800 text-sm text-[#171717] dark:text-stone-200 max-w-md mx-auto"
              >
                {notice}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Interactive Bento Grid Tailored to Newsletter Reading */}
        <section id="workflow" className="max-w-5xl mx-auto px-6 py-16 lg:py-24">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-center text-[#171717] dark:text-white text-balance mb-12">
            Built for long-form reading, not inbox triage.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Left Tall Card: Interactive Workflow Stepper */}
            <div className="md:row-span-2 rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-6 flex flex-col justify-between">
              <div className="rounded-[22px] bg-[#141413] text-white p-4 space-y-1.5 shadow-sm">
                {WORKFLOW_STEPS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeStepId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveStepId(item.id)}
                      className={`w-full text-left p-3 rounded-2xl flex items-start gap-3.5 transition-colors cursor-pointer ${
                        isActive ? 'bg-white/10' : 'hover:bg-white/5'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full ${item.bg} flex items-center justify-center shrink-0 mt-0.5`}
                      >
                        <Icon className="w-4 h-4 text-white" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs leading-relaxed text-stone-400 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 px-1">
                <p className="text-xs font-medium text-[#3784F4] mb-1">
                  {activeStep.previewTitle}
                </p>
                <p className="text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                  {activeStep.previewDetail}
                </p>
              </div>
            </div>

            {/* Top Middle Card: Selective Inbox Noise Filter */}
            <div className="rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-6 flex flex-col justify-between min-h-[250px]">
              <div className="rounded-2xl bg-white dark:bg-[#141311] p-4 border border-[#ECEAE4] dark:border-stone-800 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#171717] dark:text-stone-200">
                    Brain Food #512
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#17C964] font-medium">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    Kept
                  </span>
                </div>
                <div className="flex items-center justify-between opacity-45">
                  <span className="line-through text-[#6B6A67]">Order Receipt #4019</span>
                  <span className="inline-flex items-center gap-1 text-[#6B6A67]">
                    <X className="w-3.5 h-3.5" />
                    Skipped
                  </span>
                </div>
                <div className="flex items-center justify-between opacity-45">
                  <span className="line-through text-[#6B6A67]">Security OTP 849201</span>
                  <span className="inline-flex items-center gap-1 text-[#6B6A67]">
                    <X className="w-3.5 h-3.5" />
                    Skipped
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-[#171717] dark:text-white">
                  Signal Over Noise
                </h3>
                <p className="mt-1 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                  Automatically leaves receipts, OTP codes, and shipping alerts behind in Gmail.
                </p>
              </div>
            </div>

            {/* Top Right Card: Interactive Raw vs Clean Email Cleaner */}
            <div className="rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-6 flex flex-col justify-between min-h-[250px]">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#6B6A67] dark:text-stone-400">
                    HTML Sanitizer
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#EAE6DC] dark:bg-stone-800 text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => setCleanerView('clean')}
                      className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                        cleanerView === 'clean'
                          ? 'bg-white text-[#171717] shadow-xs dark:bg-stone-700 dark:text-white'
                          : 'text-[#6B6A67] dark:text-stone-400'
                      }`}
                    >
                      Clean
                    </button>
                    <button
                      type="button"
                      onClick={() => setCleanerView('raw')}
                      className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                        cleanerView === 'raw'
                          ? 'bg-white text-[#171717] shadow-xs dark:bg-stone-700 dark:text-white'
                          : 'text-[#6B6A67] dark:text-stone-400'
                      }`}
                    >
                      Raw Email
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-[#141311] p-4 border border-[#ECEAE4] dark:border-stone-800 text-xs">
                  {cleanerView === 'clean' ? (
                    <div className="space-y-1.5">
                      <p className="font-serif text-sm font-semibold text-[#171717] dark:text-white">
                        On Patience and Craft
                      </p>
                      <p className="font-serif text-[#474645] dark:text-stone-300 leading-relaxed">
                        Slowing down lets second-order patterns emerge clearly.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1 text-[11px] font-mono text-[#848281]">
                      <p>&lt;table width="600" bgcolor="#eee"&gt;</p>
                      <p>&lt;img src="track/open.gif" width="1"/&gt;</p>
                      <p>View in browser · Unsubscribe here</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-[#171717] dark:text-white">
                  Clutter Stripped
                </h3>
                <p className="mt-1 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                  Removes 1x1 trackers, nested tables, and noisy footers in milliseconds.
                </p>
              </div>
            </div>

            {/* Bottom Middle Card: Interactive Paper / Sepia / Night Switcher */}
            <div className="rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-6 flex flex-col justify-between min-h-[250px]">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#6B6A67] dark:text-stone-400">
                    Reading Surface
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(['paper', 'sepia', 'night'] as PreviewSurface[]).map((surface) => (
                      <button
                        key={surface}
                        type="button"
                        onClick={() => setPreviewSurface(surface)}
                        aria-label={`Preview ${surface} reading surface`}
                        className={`w-5 h-5 rounded-full border cursor-pointer transition-transform ${
                          surface === 'paper'
                            ? 'bg-white border-[#D5D0C5]'
                            : surface === 'sepia'
                            ? 'bg-[#F4ECD8] border-[#D8CBB0]'
                            : 'bg-[#171614] border-stone-600'
                        } ${previewSurface === surface ? 'ring-2 ring-[#3784F4] scale-110' : ''}`}
                      />
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-2xl p-4 border transition-colors ${surfaceCardStyles[previewSurface]}`}
                >
                  <p className="font-serif text-sm leading-relaxed">
                    “The most useful mental models compound quietly over years of deliberate reading.”
                  </p>
                  <p className="text-[11px] opacity-60 mt-2 tabular-nums">68 ch · 6 min read</p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-[#171717] dark:text-white">
                  Comfortable Type
                </h3>
                <p className="mt-1 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                  Tactile Paper, Sepia, and Night surfaces with adjustable serif scale.
                </p>
              </div>
            </div>

            {/* Bottom Right Card: Curated Writers Stack */}
            <div className="rounded-[28px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-6 flex flex-col justify-between min-h-[250px]">
              <div className="flex-1 flex flex-col justify-center gap-2.5">
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-13 h-13 rounded-full bg-[#FF4D4F] text-white font-semibold text-sm flex items-center justify-center shadow-xs"
                    title="Brain Food"
                  >
                    BF
                  </div>
                  <div
                    className="w-14 h-14 rounded-full bg-[#F5B442] text-[#171717] font-semibold text-base flex items-center justify-center shadow-xs"
                    title="James Clear"
                  >
                    JC
                  </div>
                  <div
                    className="w-13 h-13 rounded-full bg-[#FF7A1A] text-white font-semibold text-sm flex items-center justify-center shadow-xs"
                    title="COBLY"
                  >
                    CO
                  </div>
                </div>
                <p className="text-center text-xs text-[#848281]">
                  + Any writer you discover in Gmail
                </p>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-[#171717] dark:text-white">
                  Curated by You
                </h3>
                <p className="mt-1 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                  Starts with Brain Food, James Clear, and COBLY—expandable in one click.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Purpose-Built Product UI Showcase (Tactile Ruled Paper Backdrop) */}
        <section
          id="editions"
          className="border-t border-[#EFEEEB] dark:border-stone-800 bg-[#FAF9F6] dark:bg-[#161513]"
        >
          <div className="max-w-5xl mx-auto px-6 py-20">
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-[#171717] dark:text-white text-balance">
                Follow, discover, read.
                <br />
                Designed like a morning edition.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* UI Preview 1: Reading Queue */}
              <div>
                <div className="rounded-[28px] bg-white dark:bg-[#1C1B19] border border-[#EAE6DC] dark:border-stone-800 p-5 h-72 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between text-xs text-[#848281]">
                    <span className="font-semibold text-[#171717] dark:text-white">
                      Reading Queue
                    </span>
                    <span className="tabular-nums">3 unread</span>
                  </div>
                  <div className="rounded-2xl bg-[#141413] text-white p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] text-stone-400">
                      <span className="w-4 h-4 rounded-full bg-[#FF4D4F] text-white text-[9px] font-bold inline-flex items-center justify-center">
                        B
                      </span>
                      <span>Brain Food · 6 min</span>
                    </div>
                    <p className="font-serif text-sm leading-snug text-white">
                      Second-Order Thinking &amp; Mental Clarity
                    </p>
                    <p className="text-[11px] text-stone-400 line-clamp-2">
                      Most people stop at first-order consequences. Here is a calmer way to reason…
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F7F6F3] dark:bg-[#141311] px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#171717] dark:text-stone-200 truncate">
                      3-2-1: On patience &amp; craft
                    </span>
                    <span className="text-[#848281] shrink-0 ml-2">3 min</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#3784F4]">
                  <BookOpen className="w-4 h-4" />
                  <span>Reading Queue</span>
                </div>
              </div>

              {/* UI Preview 2: Inbox Discovery */}
              <div>
                <div className="rounded-[28px] bg-white dark:bg-[#1C1B19] border border-[#EAE6DC] dark:border-stone-800 p-5 h-72 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between text-xs text-[#848281]">
                    <span className="font-semibold text-[#171717] dark:text-white">
                      Spotted in Gmail
                    </span>
                    <span className="text-[#17C964] font-medium">Readable only</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { initials: 'CO', color: 'bg-[#FF7A1A]', name: 'COBLY Weekly', meta: '5 min avg', followed: true },
                      { initials: 'DD', color: 'bg-[#3784F4]', name: 'Dense Discovery', meta: '7 min avg', followed: false },
                      { initials: 'ST', color: 'bg-[#7C5CFA]', name: 'Stratechery', meta: '9 min avg', followed: false },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl bg-[#F7F6F3] dark:bg-[#141311] px-3.5 py-2.5 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-full ${item.color} text-white text-[10px] font-semibold inline-flex items-center justify-center shrink-0`}
                          >
                            {item.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-[#171717] dark:text-white truncate">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-[#848281]">{item.meta}</p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${
                            item.followed
                              ? 'bg-[#17C964]/15 text-[#148F47] dark:text-emerald-400'
                              : 'bg-[#171717] text-white dark:bg-white dark:text-[#171717]'
                          }`}
                        >
                          {item.followed ? 'Following' : '+ Follow'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#17C964]">
                  <Filter className="w-4 h-4" />
                  <span>Smart Discovery</span>
                </div>
              </div>

              {/* UI Preview 3: Distraction-Free Reader */}
              <div>
                <div className="rounded-[28px] bg-white dark:bg-[#1C1B19] border border-[#EAE6DC] dark:border-stone-800 p-5 h-72 flex flex-col justify-between overflow-hidden">
                  <div className="w-full h-1 rounded-full bg-[#EFECE5] dark:bg-stone-800 overflow-hidden">
                    <div className="w-2/3 h-full bg-[#3784F4]" />
                  </div>
                  <div className="rounded-2xl bg-[#FBF9F5] dark:bg-[#141311] border border-[#ECE7DD] dark:border-stone-800 p-4 space-y-2.5">
                    <p className="text-[11px] text-[#848281]">James Clear · Dec 24</p>
                    <p className="font-serif text-base font-semibold text-[#171717] dark:text-white">
                      Three Ideas for Quiet Focus
                    </p>
                    <p className="font-serif text-xs leading-relaxed text-[#474645] dark:text-stone-300">
                      <span className="float-left text-[1.65rem] font-semibold leading-[0.84] mr-0.5 mt-0.5 text-[#171717] dark:text-white">
                        W
                      </span>
                      hen your reading queue contains only writers you genuinely look forward to,
                      opening your inbox feels like picking up a Sunday paper.
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#848281]">
                    <span>68ch serif column</span>
                    <span>Zen mode (F)</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#474645] dark:text-stone-300">
                  <Compass className="w-4 h-4" />
                  <span>Focus Reader</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Privacy & Read-Only Protection Split */}
        <section
          id="privacy"
          className="border-t border-[#EFEEEB] dark:border-stone-800 max-w-5xl mx-auto px-6 py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <PrivacySealArtwork />
            </div>

            <div className="md:col-span-7">
              <p className="text-sm font-semibold text-[#3784F4] mb-2">Read-Only by Design</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-[#171717] dark:text-white text-balance">
                Zero inbox noise.
                <br />
                Your mailbox stays untouched.
              </h2>
              <p className="mt-4 text-base text-[#474645] dark:text-stone-300 leading-relaxed max-w-lg">
                Daybook asks only for read-only Gmail access. It never alters labels, deletes
                threads, or sends mail, and holds your Google session token strictly in browser
                memory.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-medium text-[#3784F4]">
                {[
                  'Read-Only Gmail Access',
                  'In-Memory Session Token',
                  'Strips 1x1 Open Trackers',
                  'Skips Receipts & Alerts',
                  'Local Queue & Bookmarks',
                ].map((label) => (
                  <div key={label} className="inline-flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Curated Writers Spotlight */}
        <section className="border-t border-[#EFEEEB] dark:border-stone-800 max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717] dark:text-white mb-10">
            Ready for the writers you already read
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="rounded-[26px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-7">
              <div className="rounded-2xl bg-white dark:bg-[#141311] p-4 border border-[#E8E5DE] dark:border-stone-800 flex items-center justify-between shadow-xs mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#FF4D4F] text-white text-xs font-semibold flex items-center justify-center">
                    BF
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#171717] dark:text-white">
                      Brain Food
                    </p>
                    <p className="text-xs text-[#848281]">Farnam Street · Sunday Edition</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#17C964]">Following</span>
              </div>
              <p className="text-xs text-[#848281]">Shane Parrish · Farnam Street</p>
              <h3 className="mt-1 text-lg font-semibold text-[#171717] dark:text-white">
                Brain Food — Timeless Mental Models
              </h3>
              <p className="mt-1.5 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                Long-form essays and Sunday reflections gathered cleanly without newsletter
                formatting bloat.
              </p>
            </div>

            <div className="rounded-[26px] bg-[#F7F6F3] dark:bg-[#1C1B19] p-7">
              <div className="rounded-2xl bg-white dark:bg-[#141311] p-4 border border-[#E8E5DE] dark:border-stone-800 space-y-3 shadow-xs mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#F5B442] text-[#171717] text-[11px] font-semibold flex items-center justify-center">
                      JC
                    </span>
                    <span className="text-xs font-semibold text-[#171717] dark:text-white">
                      James Clear · 3-2-1 Thursday
                    </span>
                  </div>
                  <span className="text-[11px] text-[#3784F4] font-medium">3 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#FF7A1A] text-white text-[11px] font-semibold flex items-center justify-center">
                      CO
                    </span>
                    <span className="text-xs font-semibold text-[#171717] dark:text-white">
                      COBLY Dispatch
                    </span>
                  </div>
                  <span className="text-[11px] text-[#3784F4] font-medium">5 min</span>
                </div>
              </div>
              <p className="text-xs text-[#848281]">Plus Auto-Detected Digests</p>
              <h3 className="mt-1 text-lg font-semibold text-[#171717] dark:text-white">
                James Clear, COBLY &amp; Inbox Picks
              </h3>
              <p className="mt-1.5 text-sm text-[#6B6A67] dark:text-stone-400 leading-relaxed">
                Spots Substack, Ghost, and independent writers already arriving in Gmail so you
                can follow them in one click.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Frequently Asked Questions */}
        <section
          id="faqs"
          className="border-t border-[#EFEEEB] dark:border-stone-800 max-w-5xl mx-auto px-6 py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-white text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="md:col-span-7 divide-y divide-[#EFEEEB] dark:divide-stone-800">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="py-5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center gap-4 text-left cursor-pointer group"
                    >
                      <span
                        className={`text-[#FF5310] transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      >
                        <Plus className="w-5 h-5" strokeWidth={2.2} />
                      </span>
                      <span className="text-base font-medium text-[#171717] dark:text-white group-hover:opacity-80 transition-opacity">
                        {item.q}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pl-9 text-sm leading-relaxed text-[#6B6A67] dark:text-stone-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 7: Warm Morning Desk Call to Action */}
        <section className="bg-[#FAF8F3] dark:bg-[#191815] border-t border-[#EFEEEB] dark:border-stone-800">
          <div className="max-w-5xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717] dark:text-white">
                Open your morning edition
              </h2>
              <p className="mt-3 text-base text-[#474645] dark:text-stone-300 leading-relaxed max-w-md">
                Sign in with Google to gather Brain Food, James Clear, COBLY, and your favorite
                writers into one calm reading queue.
              </p>
              <div className="mt-6">
                <GoogleSignInButton
                  onClick={onSignIn}
                  isLoading={isSigningIn}
                  label="Sign in with Google"
                />
              </div>
            </div>

            <div className="md:col-span-6">
              <MorningDeskCtaArtwork />
            </div>
          </div>
        </section>
      </main>

      {/* Section 8: Minimal Editorial Footer */}
      <footer className="bg-white dark:bg-[#121211] border-t border-[#EFEEEB] dark:border-stone-800">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2 sm:col-span-1">
            <DaybookLogoMark className="w-6 h-6 text-[#848281]" />
          </div>

          <div>
            <p className="font-semibold text-[#171717] dark:text-white mb-3">Product</p>
            <ul className="space-y-2 text-[#848281]">
              <li>
                <a href="#workflow" className="hover:text-[#171717] dark:hover:text-white">
                  Workflow
                </a>
              </li>
              <li>
                <a href="#editions" className="hover:text-[#171717] dark:hover:text-white">
                  Editions
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-[#171717] dark:hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-[#171717] dark:text-white mb-3">Curated</p>
            <ul className="space-y-2 text-[#848281]">
              <li>Brain Food</li>
              <li>James Clear</li>
              <li>COBLY</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-[#171717] dark:text-white mb-3">Privacy</p>
            <ul className="space-y-2 text-[#848281]">
              <li>
                <a href="#privacy" className="hover:text-[#171717] dark:hover:text-white">
                  Read-Only Gmail
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-[#171717] dark:hover:text-white">
                  In-Memory Auth
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:text-right text-[#A8A6A1]">© 2026 Daybook</div>
        </div>
      </footer>
    </div>
  );
};
