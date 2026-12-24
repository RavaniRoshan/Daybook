import React, { useState } from 'react';
import {
  Archive,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  Compass,
  Filter,
  Lock,
  Mail,
  Menu,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DaybookLogoMark,
  FooterEditionCardArtwork,
  FooterPixelMosaicStrip,
  HeroEditorialLeftArtwork,
  HeroEditorialRightArtwork,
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
    previewTitle: 'Daily edition ready',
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

type PreviewScale = 'sm' | 'md' | 'lg';

export const SignedOutLanding: React.FC<SignedOutLandingProps> = ({
  onSignIn,
  isSigningIn,
  notice,
}) => {
  const [activeStepId, setActiveStepId] = useState<string>('connect');
  const [previewScale, setPreviewScale] = useState<PreviewScale>('md');
  const [cleanerView, setCleanerView] = useState<'clean' | 'raw'>('clean');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showTopNotice, setShowTopNotice] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const activeStep =
    WORKFLOW_STEPS.find((s) => s.id === activeStepId) || WORKFLOW_STEPS[0];

  const scaleClasses: Record<PreviewScale, string> = {
    sm: 'text-[13px] leading-relaxed',
    md: 'text-sm leading-relaxed',
    lg: 'text-[15.5px] leading-relaxed',
  };

  return (
    <div className="min-h-screen bg-[#121211] text-[#F4F3F0] overflow-x-hidden">
      {/* Optional Slim Top Editorial Announcement Strip */}
      {showTopNotice && (
        <div className="bg-[#D48430] text-[#121211] text-[11px] sm:text-xs font-medium px-10 py-2 min-h-9 flex items-center justify-center relative">
          <p className="text-center leading-snug text-balance">
            Curated Gmail reader — Brain Food, James Clear, and COBLY in one calm queue
          </p>
          <button
            type="button"
            onClick={() => setShowTopNotice(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 sm:right-4 p-1.5 rounded hover:bg-black/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Bar Contract: 3 zones separated by gap-4/lg:gap-8, clean border, sharp rectangular primary button */}
      <header className="border-b border-stone-800/80 relative z-20 bg-[#121211]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3784F4]"
          >
            <DaybookLogoMark className="w-6 h-6" />
            <span>Daybook</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-5 lg:gap-8 text-[14px] font-medium text-stone-300"
          >
            <a
              href="#workflow"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Workflow
            </a>
            <a
              href="#editions"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Editions
            </a>
            <a
              href="#writers"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Writers
            </a>
            <a
              href="#privacy"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Privacy
            </a>
            <a
              href="#faqs"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onSignIn}
              disabled={isSigningIn}
              className="folio-btn h-9 sm:h-10 px-3.5 sm:px-5 rounded-[2px] bg-[#F4F3F0] text-[#121211] hover:bg-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isSigningIn ? 'Connecting…' : 'Connect Gmail'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded text-stone-300 hover:text-white hover:bg-stone-800/70 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-stone-800/80 bg-[#151412] px-4 py-3 grid grid-cols-2 gap-1 text-sm font-medium text-stone-300"
          >
            {[
              { href: '#workflow', label: 'Workflow' },
              { href: '#editions', label: 'Editions' },
              { href: '#writers', label: 'Writers' },
              { href: '#privacy', label: 'Privacy' },
              { href: '#faqs', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg hover:bg-stone-800/60 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Section 1: Subtle Dark Editorial Hero (Flat, Glow-Free Canvas) */}
        <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-[#121211]">
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute lg:-left-24 xl:-left-6 2xl:left-4 top-6 xl:top-2 lg:w-[270px] xl:w-[345px]"
          >
            <HeroEditorialLeftArtwork />
          </div>
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute lg:-right-24 xl:-right-6 2xl:right-4 top-6 xl:top-2 lg:w-[270px] xl:w-[345px]"
          >
            <HeroEditorialRightArtwork />
          </div>

          <div className="max-w-xl xl:max-w-2xl mx-auto px-5 sm:px-6 text-center relative z-10">
            <h1 className="text-[2.25rem] sm:text-[3.35rem] lg:text-[3.8rem] xl:text-[4.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white text-balance">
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

            <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.6] font-medium text-stone-300 max-w-xl mx-auto text-balance">
              Connect Gmail with read-only access to gather Brain Food, James Clear, COBLY, and
              other readable writers—free of inbox noise.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
              <GoogleSignInButton
                onClick={onSignIn}
                isLoading={isSigningIn}
                label="Sign in with Google"
              />
              <a
                href="#workflow"
                className="folio-btn h-12 px-6 rounded-full bg-[#1E1D1A] text-[#F4F3F0] border border-stone-800 hover:bg-[#272622] text-[15px] font-medium inline-flex items-center justify-center whitespace-nowrap"
              >
                See How It Reads
              </a>
            </div>

            {notice && (
              <div
                role="alert"
                className="mt-6 p-4 rounded-2xl bg-[#1C1B19] border border-stone-800 text-sm text-stone-200 max-w-md mx-auto"
              >
                {notice}
              </div>
            )}

            {/* Compact Editorial Art Pair for Mobile & Tablet Viewports */}
            <div
              aria-hidden="true"
              className="lg:hidden mt-10 grid grid-cols-2 gap-3 max-w-md mx-auto items-center"
            >
              <div className="max-w-[190px] mx-auto w-full">
                <HeroEditorialLeftArtwork />
              </div>
              <div className="max-w-[190px] mx-auto w-full">
                <HeroEditorialRightArtwork />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Bento Grid Tailored to Dark Newsletter Reading */}
        <section id="workflow" className="max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-16 lg:py-24">
          <h2 className="text-[1.75rem] sm:text-4xl font-semibold tracking-[-0.025em] text-center text-white text-balance mb-9 sm:mb-12">
            Built for long-form reading, not inbox triage.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Left Tall Card: Interactive Workflow Stepper */}
            <div className="md:col-span-2 lg:col-span-1 lg:row-span-2 rounded-[28px] bg-[#1A1917] border border-stone-800/80 p-5 sm:p-6 flex flex-col justify-between">
              <div className="rounded-[22px] bg-[#111110] border border-stone-800/80 text-white p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-1.5">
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

              <div className="pt-5 sm:pt-6 px-1">
                <p className="text-xs font-medium text-[#5B9BFF] mb-1">
                  {activeStep.previewTitle}
                </p>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {activeStep.previewDetail}
                </p>
              </div>
            </div>

            {/* Top Middle Card: Selective Inbox Noise Filter */}
            <div className="rounded-[28px] bg-[#1A1917] border border-stone-800/80 p-6 flex flex-col justify-between min-h-[250px]">
              <div className="rounded-2xl bg-[#121211] p-4 border border-stone-800 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-stone-100">Brain Food #512</span>
                  <span className="inline-flex items-center gap-1 text-[#17C964] font-medium">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    Kept
                  </span>
                </div>
                <div className="flex items-center justify-between text-stone-500">
                  <span className="line-through">Order Receipt #4019</span>
                  <span className="inline-flex items-center gap-1">
                    <X className="w-3.5 h-3.5" />
                    Skipped
                  </span>
                </div>
                <div className="flex items-center justify-between text-stone-500">
                  <span className="line-through">Security OTP 849201</span>
                  <span className="inline-flex items-center gap-1">
                    <X className="w-3.5 h-3.5" />
                    Skipped
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-white">Signal Over Noise</h3>
                <p className="mt-1 text-sm text-stone-400 leading-relaxed">
                  Automatically leaves receipts, OTP codes, and shipping alerts behind in Gmail.
                </p>
              </div>
            </div>

            {/* Top Right Card: Interactive Raw vs Clean Email Cleaner */}
            <div className="rounded-[28px] bg-[#1A1917] border border-stone-800/80 p-5 sm:p-6 flex flex-col justify-between min-h-[250px]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-stone-400 whitespace-nowrap">
                    HTML Sanitizer
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#262420] text-[11px] font-medium shrink-0">
                    <button
                      type="button"
                      onClick={() => setCleanerView('clean')}
                      className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                        cleanerView === 'clean'
                          ? 'bg-[#36342F] text-white'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      Clean
                    </button>
                    <button
                      type="button"
                      onClick={() => setCleanerView('raw')}
                      className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                        cleanerView === 'raw'
                          ? 'bg-[#36342F] text-white'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      Raw Email
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#121211] p-4 border border-stone-800 text-xs overflow-x-auto">
                  {cleanerView === 'clean' ? (
                    <div className="space-y-1.5">
                      <p className="font-serif text-sm font-semibold text-white">
                        On Patience and Craft
                      </p>
                      <p className="font-serif text-stone-300 leading-relaxed">
                        Slowing down lets second-order patterns emerge clearly.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1 text-[11px] font-mono text-stone-400">
                      <p>&lt;table width="600" bgcolor="#eee"&gt;</p>
                      <p>&lt;img src="track/open.gif" width="1"/&gt;</p>
                      <p>View in browser · Unsubscribe here</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-white">Clutter Stripped</h3>
                <p className="mt-1 text-sm text-stone-400 leading-relaxed">
                  Removes 1x1 trackers, nested tables, and noisy footers in milliseconds.
                </p>
              </div>
            </div>

            {/* Bottom Middle Card: Interactive Dark Typography Scale Switcher */}
            <div className="rounded-[28px] bg-[#1A1917] border border-stone-800/80 p-5 sm:p-6 flex flex-col justify-between min-h-[250px]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-stone-400 whitespace-nowrap">
                    Text Size
                  </span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#262420] text-[11px] font-medium shrink-0">
                    {(
                      [
                        { id: 'sm', label: 'Compact' },
                        { id: 'md', label: 'Standard' },
                        { id: 'lg', label: 'Large' },
                      ] as Array<{ id: PreviewScale; label: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPreviewScale(opt.id)}
                        className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                          previewScale === opt.id
                            ? 'bg-[#36342F] text-white'
                            : 'text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl p-4 border bg-[#121211] text-[#EAE6DF] border-stone-800">
                  <p className={`font-serif ${scaleClasses[previewScale]}`}>
                    “The most useful mental models compound quietly over years of deliberate reading.”
                  </p>
                  <p className="text-[11px] text-stone-400 mt-2 tabular-nums inline-flex items-center gap-1.5">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>68 ch · ~6 min read</span>
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-white">Easy on Your Eyes</h3>
                <p className="mt-1 text-sm text-stone-400 leading-relaxed">
                  Low-glare dark paper surface with adjustable serif scale and wide margins.
                </p>
              </div>
            </div>

            {/* Bottom Right Card: Curated Writers Stack */}
            <div className="rounded-[28px] bg-[#1A1917] border border-stone-800/80 p-6 flex flex-col justify-between min-h-[250px]">
              <div className="flex-1 flex flex-col justify-center gap-2.5">
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-13 h-13 rounded-full bg-[#FF4D4F] text-white font-semibold text-sm flex items-center justify-center"
                    title="Brain Food"
                  >
                    BF
                  </div>
                  <div
                    className="w-14 h-14 rounded-full bg-[#F5B442] text-[#171717] font-semibold text-base flex items-center justify-center"
                    title="James Clear"
                  >
                    JC
                  </div>
                  <div
                    className="w-13 h-13 rounded-full bg-[#FF7A1A] text-white font-semibold text-sm flex items-center justify-center"
                    title="COBLY"
                  >
                    CO
                  </div>
                </div>
                <p className="text-center text-xs text-stone-400">
                  + Any writer you discover in Gmail
                </p>
              </div>

              <div className="pt-4">
                <h3 className="text-base font-semibold text-white">Curated by You</h3>
                <p className="mt-1 text-sm text-stone-400 leading-relaxed">
                  Starts with Brain Food, James Clear, and COBLY—expandable in one click.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Purpose-Built Dark Product UI Showcase */}
        <section
          id="editions"
          className="border-t border-stone-800 bg-[#161513]"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
            <div className="max-w-xl mb-10 sm:mb-12">
              <h2 className="text-[1.75rem] sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-white text-balance">
                Follow, discover, read.
                <br />
                Calm focus, night or day.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* UI Preview 1: Reading Queue */}
              <div>
                <div className="rounded-[28px] bg-[#1C1B19] border border-stone-800 p-5 min-h-[18rem] flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span className="font-semibold text-white">Reading Queue</span>
                    <span className="tabular-nums">3 unread</span>
                  </div>
                  <div className="rounded-2xl bg-[#121211] border border-stone-800 text-white p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-stone-400">
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <span className="w-4 h-4 rounded-full bg-[#FF4D4F] text-white text-[9px] font-bold inline-flex items-center justify-center shrink-0">
                          B
                        </span>
                        <span className="truncate">Brain Food</span>
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        ~6 min read
                      </span>
                    </div>
                    <p className="font-serif text-sm leading-snug text-white">
                      Second-Order Thinking &amp; Mental Clarity
                    </p>
                    <p className="text-[11px] text-stone-400 line-clamp-2">
                      Most people stop at first-order consequences. Here is a calmer way to reason…
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#141311] border border-stone-800/80 px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-stone-200 truncate">
                      3-2-1: On patience &amp; craft
                    </span>
                    <span className="text-stone-400 shrink-0 ml-2 tabular-nums">~3 min read</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#5B9BFF]">
                  <BookOpen className="w-4 h-4" />
                  <span>Reading Queue</span>
                </div>
              </div>

              {/* UI Preview 2: Inbox Discovery */}
              <div>
                <div className="rounded-[28px] bg-[#1C1B19] border border-stone-800 p-5 min-h-[18rem] flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span className="font-semibold text-white">Spotted in Gmail</span>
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
                        className="rounded-xl bg-[#141311] border border-stone-800/80 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-full ${item.color} text-white text-[10px] font-semibold inline-flex items-center justify-center shrink-0`}
                          >
                            {item.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-white truncate">{item.name}</p>
                            <p className="text-[10px] text-stone-400">{item.meta}</p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${
                            item.followed
                              ? 'bg-[#17C964]/15 text-emerald-400'
                              : 'bg-[#F4F3F0] text-[#171717]'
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

              {/* UI Preview 3: Distraction-Free Dark Reader */}
              <div className="md:col-span-2 lg:col-span-1">
                <div className="rounded-[28px] bg-[#1C1B19] border border-stone-800 p-5 min-h-[18rem] flex flex-col justify-between gap-3">
                  <div className="w-full h-1 rounded-full bg-stone-800 overflow-hidden">
                    <div className="w-2/3 h-full bg-[#3784F4]" />
                  </div>
                  <div className="rounded-2xl bg-[#121211] border border-stone-800 p-4 space-y-2.5">
                    <p className="text-[11px] text-stone-400">James Clear · Dec 24</p>
                    <p className="font-serif text-base font-semibold text-white">
                      Three Ideas for Quiet Focus
                    </p>
                    <p className="font-serif text-xs leading-relaxed text-stone-300">
                      <span className="float-left text-[1.65rem] font-semibold leading-[0.84] mr-0.5 mt-0.5 text-white">
                        W
                      </span>
                      hen your reading queue contains only writers you genuinely look forward to,
                      opening your inbox feels like picking up a quiet edition.
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400">
                    <span>68ch serif column</span>
                    <span>Zen mode (F)</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-stone-300">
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
          className="border-t border-stone-800 max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <PrivacySealArtwork />
            </div>

            <div className="md:col-span-7">
              <p className="text-sm font-semibold text-[#5B9BFF] mb-2">Read-Only by Design</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-white text-balance">
                Zero inbox noise.
                <br />
                Your mailbox stays untouched.
              </h2>
              <p className="mt-4 text-base text-stone-300 leading-relaxed max-w-lg">
                Daybook asks only for read-only Gmail access. It never alters labels, deletes
                threads, or sends mail, and holds your Google session token strictly in browser
                memory.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-medium text-[#5B9BFF]">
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
        <section id="writers" className="border-t border-stone-800 max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <h2 className="text-[1.75rem] sm:text-4xl font-semibold tracking-[-0.025em] text-white mb-8 sm:mb-10">
            Ready for the writers you already read
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
            <div className="rounded-[26px] bg-[#1A1917] border border-stone-800/80 p-5 sm:p-7">
              <div className="rounded-2xl bg-[#121211] p-4 border border-stone-800 flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#FF4D4F] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                    BF
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">Brain Food</p>
                    <p className="text-xs text-stone-400 truncate">Farnam Street · Sunday Edition</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#17C964] shrink-0">Following</span>
              </div>
              <p className="text-xs text-stone-400">Shane Parrish · Farnam Street</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                Brain Food — Timeless Mental Models
              </h3>
              <p className="mt-1.5 text-sm text-stone-400 leading-relaxed">
                Long-form essays and Sunday reflections gathered cleanly without newsletter
                formatting bloat.
              </p>
            </div>

            <div className="rounded-[26px] bg-[#1A1917] border border-stone-800/80 p-5 sm:p-7">
              <div className="rounded-2xl bg-[#121211] p-4 border border-stone-800 space-y-3 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-7 h-7 rounded-full bg-[#F5B442] text-[#171717] text-[11px] font-semibold flex items-center justify-center shrink-0">
                      JC
                    </span>
                    <span className="text-xs font-semibold text-white truncate">
                      James Clear · 3-2-1 Thursday
                    </span>
                  </div>
                  <span className="text-[11px] text-[#5B9BFF] font-medium tabular-nums shrink-0">
                    ~3 min read
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-7 h-7 rounded-full bg-[#FF7A1A] text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
                      CO
                    </span>
                    <span className="text-xs font-semibold text-white truncate">COBLY Dispatch</span>
                  </div>
                  <span className="text-[11px] text-[#5B9BFF] font-medium tabular-nums shrink-0">
                    ~5 min read
                  </span>
                </div>
              </div>
              <p className="text-xs text-stone-400">Plus Auto-Detected Digests</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                James Clear, COBLY &amp; Inbox Picks
              </h3>
              <p className="mt-1.5 text-sm text-stone-400 leading-relaxed">
                Spots Substack, Ghost, and independent writers already arriving in Gmail so you
                can follow them in one click.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Frequently Asked Questions */}
        <section
          id="faqs"
          className="border-t border-stone-800 max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-white text-balance">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="md:col-span-7 divide-y divide-stone-800">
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
                      <span className="text-base font-medium text-white group-hover:opacity-80 transition-opacity">
                        {item.q}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pl-9 text-sm leading-relaxed text-stone-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* Editorial Split Footer with Framed Product Card & Pixel Mosaic Edge */}
      <footer className="bg-[#141412] border-t border-stone-800/90">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 pt-14 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Two-tone headline, inline shortcuts, dual link columns, trust metadata */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl sm:text-[2.35rem] font-semibold tracking-[-0.025em] leading-[1.14] text-balance">
                <span className="text-[#F4F3F0] block">Read every issue</span>
                <span className="text-[#85827A] block">without inbox noise</span>
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium">
                <span className="text-stone-500">Explore</span>
                <a href="#workflow" className="text-stone-200 hover:text-white transition-colors">
                  Reading Queue
                </a>
                <a href="#editions" className="text-stone-200 hover:text-white transition-colors">
                  Smart Discovery
                </a>
                <a href="#editions" className="text-stone-200 hover:text-white transition-colors">
                  Focus Reader
                </a>
                <a href="#writers" className="text-stone-200 hover:text-white transition-colors">
                  Curated Writers
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-8 max-w-sm text-sm text-stone-300">
                <ul className="space-y-2.5">
                  <li>
                    <a href="#top" className="hover:text-white transition-colors">
                      Homepage
                    </a>
                  </li>
                  <li>
                    <a href="#workflow" className="hover:text-white transition-colors">
                      Workflow
                    </a>
                  </li>
                  <li>
                    <a href="#editions" className="hover:text-white transition-colors">
                      Editions
                    </a>
                  </li>
                  <li>
                    <a href="#writers" className="hover:text-white transition-colors">
                      Writers
                    </a>
                  </li>
                </ul>

                <ul className="space-y-2.5">
                  <li>
                    <a href="#privacy" className="hover:text-white transition-colors">
                      Privacy Model
                    </a>
                  </li>
                  <li>
                    <a href="#privacy" className="hover:text-white transition-colors">
                      Read-Only Gmail
                    </a>
                  </li>
                  <li>
                    <a href="#faqs" className="hover:text-white transition-colors">
                      FAQs
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={isSigningIn}
                  aria-label="Connect Gmail account"
                  title="Connect Gmail"
                  className="w-9 h-9 rounded-lg bg-[#1E1D1A] border border-stone-800 text-stone-300 hover:text-white hover:border-stone-700 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                </button>
                <a
                  href="#privacy"
                  aria-label="Read-only Gmail privacy guarantees"
                  title="Read-only privacy"
                  className="w-9 h-9 rounded-lg bg-[#1E1D1A] border border-stone-800 text-stone-300 hover:text-white hover:border-stone-700 inline-flex items-center justify-center transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="mt-9 space-y-2 text-xs text-stone-500">
              <div className="flex flex-wrap items-center gap-2">
                <span>Read calmly with</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1C1B19] border border-stone-800 text-stone-300 font-medium">
                  <Lock className="w-3 h-3 text-stone-400" aria-hidden="true" />
                  Read-Only
                </span>
                <span>Gmail access</span>
              </div>
              <p>Copyright © 2026 Daybook Reader</p>
              <p className="text-stone-600">Curated for Brain Food, James Clear &amp; COBLY</p>
            </div>
          </div>

          {/* Right Column: Framed Editorial Showcase Card */}
          <div className="md:col-span-5 md:justify-self-end w-full max-w-[340px] mx-auto md:mx-0">
            <div className="rounded-2xl bg-[#1A1916] border border-stone-800 p-2">
              <div className="relative rounded-xl overflow-hidden aspect-[5/6] bg-[#1A2229]">
                <FooterEditionCardArtwork />
                <div className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-[#121211] via-[#121211]/85 to-transparent">
                  <p className="text-sm leading-relaxed text-[#F4F3F0] font-medium">
                    Daybook turns your subscribed newsletters into one calm, distraction-free daily
                    edition.
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={onSignIn}
                      disabled={isSigningIn}
                      className="folio-btn h-10 px-4 rounded-lg bg-[#F4F3F0] text-[#121211] hover:bg-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                    >
                      {isSigningIn ? 'Connecting…' : 'Connect Gmail'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pixel-Mosaic Edge & Quiet Attribution */}
        <div className="relative border-t border-stone-800/60 bg-[#121211]">
          <FooterPixelMosaicStrip />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[11px] font-medium text-stone-400 px-3 py-0.5 bg-[#121211]/80 rounded">
              Crafted for calm reading · Daybook
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
