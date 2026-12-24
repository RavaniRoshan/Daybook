import React from 'react';

export const DaybookLogoMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Rounded dark-slate cover with crisp rim */}
    <rect x="2" y="3" width="24" height="22" rx="6" fill="#F4F3F0" />
    {/* Left page */}
    <path
      d="M5.5 6.5C5.5 5.95 5.95 5.5 6.5 5.5H13V22.5H6.5C5.95 22.5 5.5 22.05 5.5 21.5V6.5Z"
      fill="#181715"
    />
    {/* Right page */}
    <path
      d="M15 5.5H21.5C22.05 5.5 22.5 5.95 22.5 6.5V21.5C22.5 22.05 22.05 22.5 21.5 22.5H15V5.5Z"
      fill="#24221E"
    />
    {/* Bookmark ribbon */}
    <path d="M17.5 5.5H20.5V14L19 12.6L17.5 14V5.5Z" fill="#FF5310" />
    {/* Subtle text rules on left page */}
    <rect x="7.5" y="9" width="3.5" height="1.4" rx="0.7" fill="#5B9BFF" />
    <rect x="7.5" y="12.2" width="3.5" height="1.4" rx="0.7" fill="#8C877E" />
    <rect x="7.5" y="15.4" width="2.8" height="1.4" rx="0.7" fill="#8C877E" />
  </svg>
);

export const HeroEditorialLeftArtwork: React.FC = () => (
  <svg
    viewBox="0 0 380 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto select-none"
    aria-hidden="true"
  >
    {/* Subtle obsidian paper backdrop */}
    <circle cx="170" cy="205" r="128" fill="#161513" />

    {/* Floating sealed envelope transitioning into reading card */}
    <g transform="rotate(-11 95 110)">
      <rect x="44" y="68" width="128" height="84" rx="16" fill="#21201C" stroke="#36332D" strokeWidth="2" />
      <path d="M52 78L108 116L164 78" stroke="#5B9BFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="152" cy="76" r="12" fill="#FF5310" />
      <path d="M147 76L150.5 79.5L157.5 72.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Open dark-edition magazine digest card */}
    <g className="folio-float-slow">
      <rect x="72" y="156" width="210" height="164" rx="22" fill="#191815" stroke="#36332D" strokeWidth="2" />
      {/* Spine */}
      <line x1="177" y1="168" x2="177" y2="308" stroke="#2D2B26" strokeWidth="2" />
      {/* Bookmark */}
      <path d="M234 156H252V202L243 194L234 202V156Z" fill="#FF5310" />
      {/* Left column prose */}
      <rect x="92" y="182" width="38" height="8" rx="4" fill="#5B9BFF" />
      <rect x="92" y="202" width="66" height="6" rx="3" fill="#F4F3F0" />
      <rect x="92" y="216" width="58" height="6" rx="3" fill="#F4F3F0" />
      <rect x="92" y="236" width="68" height="5" rx="2.5" fill="#5A5750" />
      <rect x="92" y="248" width="62" height="5" rx="2.5" fill="#5A5750" />
      <rect x="92" y="260" width="66" height="5" rx="2.5" fill="#5A5750" />
      <rect x="92" y="272" width="48" height="5" rx="2.5" fill="#5A5750" />
      {/* Right column prose */}
      <rect x="194" y="216" width="66" height="5" rx="2.5" fill="#5A5750" />
      <rect x="194" y="228" width="60" height="5" rx="2.5" fill="#5A5750" />
      <rect x="194" y="240" width="66" height="5" rx="2.5" fill="#5A5750" />
      <rect x="194" y="258" width="64" height="32" rx="8" fill="#23221E" />
    </g>

    {/* Warm stone ceramic espresso cup */}
    <g transform="translate(230 278)">
      <ellipse cx="44" cy="64" rx="44" ry="12" fill="#282621" />
      <rect x="16" y="24" width="56" height="40" rx="14" fill="#EAE6DF" />
      <path d="M72 32C82 32 86 38 86 44C86 50 82 56 72 56" stroke="#EAE6DF" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="44" cy="24" rx="28" ry="6" fill="#A97142" />
      {/* Steam */}
      <path d="M34 12C30 4 38 -2 34 -10" stroke="#5A5750" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 14C46 6 54 0 50 -8" stroke="#5A5750" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </svg>
);

export const HeroEditorialRightArtwork: React.FC = () => (
  <svg
    viewBox="0 0 380 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto select-none"
    aria-hidden="true"
  >
    <circle cx="205" cy="205" r="126" fill="#161513" />

    {/* Curated writer stack */}
    <g transform="rotate(7 215 170)" className="folio-float-slow">
      {/* Bottom card: COBLY */}
      <rect x="92" y="226" width="212" height="72" rx="18" fill="#191815" stroke="#36332D" strokeWidth="2" />
      <circle cx="126" cy="262" r="16" fill="#FF7A1A" />
      <text x="126" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">CO</text>
      <rect x="154" y="250" width="94" height="7" rx="3.5" fill="#F4F3F0" />
      <rect x="154" y="265" width="68" height="5" rx="2.5" fill="#6E6A63" />

      {/* Middle card: James Clear */}
      <rect x="76" y="152" width="212" height="72" rx="18" fill="#1E1D19" stroke="#3B3832" strokeWidth="2" />
      <circle cx="110" cy="188" r="16" fill="#F5B442" />
      <text x="110" y="192" textAnchor="middle" fill="#171717" fontSize="11" fontWeight="700">JC</text>
      <rect x="138" y="176" width="106" height="7" rx="3.5" fill="#F4F3F0" />
      <rect x="138" y="191" width="76" height="5" rx="2.5" fill="#6E6A63" />

      {/* Top card: Brain Food */}
      <rect x="98" y="76" width="216" height="76" rx="18" fill="#262420" stroke="#47433B" strokeWidth="2" />
      <circle cx="132" cy="114" r="16" fill="#FF4D4F" />
      <text x="132" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">BF</text>
      <rect x="160" y="101" width="114" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="160" y="117" width="80" height="5" rx="2.5" fill="#8C877E" />
      <circle cx="292" cy="96" r="10" fill="#17C964" />
      <path d="M288 96L291 99L296 93" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Minimalist reading glasses */}
    <g transform="translate(88 296) rotate(-8)">
      <circle cx="34" cy="24" r="22" fill="#24221E" fillOpacity="0.72" stroke="#EAE6DF" strokeWidth="4" />
      <circle cx="102" cy="24" r="22" fill="#24221E" fillOpacity="0.72" stroke="#EAE6DF" strokeWidth="4" />
      <path d="M56 22C62 16 74 16 80 22" stroke="#EAE6DF" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 20L0 14" stroke="#EAE6DF" strokeWidth="4" strokeLinecap="round" />
      <path d="M124 20L138 14" stroke="#EAE6DF" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);

export const PrivacySealArtwork: React.FC = () => (
  <svg
    viewBox="0 0 360 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[330px] h-auto mx-auto select-none"
    aria-hidden="true"
  >
    <circle cx="180" cy="160" r="120" fill="#19202B" />

    {/* Quiet mail sheet behind */}
    <g transform="rotate(-6 180 160)">
      <rect x="82" y="76" width="196" height="154" rx="22" fill="#1D1C19" stroke="#34322D" strokeWidth="2" />
      <rect x="106" y="104" width="76" height="8" rx="4" fill="#5A5750" />
      <rect x="106" y="124" width="142" height="6" rx="3" fill="#373530" />
      <rect x="106" y="138" width="128" height="6" rx="3" fill="#373530" />
      <rect x="106" y="152" width="136" height="6" rx="3" fill="#373530" />
    </g>

    {/* Crisp foreground protective seal card */}
    <g className="folio-float-slow">
      <rect x="110" y="114" width="140" height="122" rx="24" fill="#262420" stroke="#444038" strokeWidth="2" />
      {/* Lock / Shield emblem */}
      <path
        d="M180 140C193 140 206 144 208 152C210 168 197 183 180 191C163 183 150 168 152 152C154 144 167 140 180 140Z"
        fill="#3784F4"
      />
      <path d="M171 164L177.5 170.5L190 158" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="144" y="206" width="72" height="7" rx="3.5" fill="#6E6A63" />
    </g>

    {/* Floating read-only indicator */}
    <g transform="translate(232 76)">
      <rect x="0" y="0" width="92" height="36" rx="18" fill="#17C964" />
      <circle cx="18" cy="18" r="6" fill="#FFFFFF" />
      <rect x="31" y="15" width="46" height="6" rx="3" fill="#FFFFFF" />
    </g>
  </svg>
);

export const MorningDeskCtaArtwork: React.FC = () => (
  <svg
    viewBox="0 0 460 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[440px] h-auto ml-auto select-none"
    aria-hidden="true"
  >
    {/* Warm evening desk lamp arc */}
    <path d="M72 206C72 118 143 48 230 48C317 48 388 118 388 206" fill="#23211C" />

    {/* Desk surface line */}
    <line x1="36" y1="206" x2="424" y2="206" stroke="#3A3730" strokeWidth="3" strokeLinecap="round" />

    {/* Open Daybook edition */}
    <rect x="118" y="88" width="196" height="118" rx="16" fill="#1A1916" stroke="#3B3832" strokeWidth="2" />
    <line x1="216" y1="98" x2="216" y2="198" stroke="#2D2B26" strokeWidth="2" />
    <path d="M276 88H292V126L284 119L276 126V88Z" fill="#FF5310" />
    <rect x="136" y="110" width="42" height="6" rx="3" fill="#5B9BFF" />
    <rect x="136" y="126" width="62" height="6" rx="3" fill="#F4F3F0" />
    <rect x="136" y="142" width="58" height="4.5" rx="2.25" fill="#5A5750" />
    <rect x="136" y="153" width="62" height="4.5" rx="2.25" fill="#5A5750" />
    <rect x="136" y="164" width="52" height="4.5" rx="2.25" fill="#5A5750" />
    <rect x="234" y="138" width="60" height="4.5" rx="2.25" fill="#5A5750" />
    <rect x="234" y="149" width="54" height="4.5" rx="2.25" fill="#5A5750" />
    <rect x="234" y="160" width="62" height="4.5" rx="2.25" fill="#5A5750" />

    {/* Warm ceramic mug */}
    <rect x="336" y="154" width="44" height="52" rx="10" fill="#EAE6DF" />
    <path d="M380 165C388 165 391 171 391 177C391 183 388 189 380 189" stroke="#EAE6DF" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M352 142C349 135 356 130 353 123" stroke="#5A5750" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M366 144C363 137 370 132 367 125" stroke="#5A5750" strokeWidth="2.5" strokeLinecap="round" />

    {/* Floating writer badges */}
    <circle cx="88" cy="144" r="22" fill="#F5B442" />
    <text x="88" y="149" textAnchor="middle" fill="#171717" fontSize="13" fontWeight="700">JC</text>
    <circle cx="358" cy="96" r="18" fill="#FF4D4F" />
    <text x="358" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">BF</text>
  </svg>
);

export const FooterEditionCardArtwork: React.FC = () => (
  <svg
    viewBox="0 0 360 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full object-cover select-none"
    aria-hidden="true"
  >
    {/* Quiet dusk-blue botanical / evening study background */}
    <rect width="360" height="420" fill="#1A2229" />
    <rect y="210" width="360" height="210" fill="#161D19" />

    {/* Subtle crescent moon & quiet stars */}
    <path
      d="M278 62C264 62 252 73 252 88C252 103 264 114 278 114C284 114 289 112 293 109C283 107 275 98 275 88C275 78 283 69 293 67C289 64 284 62 278 62Z"
      fill="#DCD7C9"
    />
    <rect x="64" y="58" width="4" height="4" rx="1" fill="#5D6B78" />
    <rect x="132" y="42" width="3" height="3" rx="1" fill="#5D6B78" />
    <rect x="206" y="76" width="4" height="4" rx="1" fill="#5D6B78" />

    {/* Distant rolling hills in matte sage & slate */}
    <path d="M0 232C78 206 168 214 248 238C296 252 332 246 360 234V420H0V232Z" fill="#1D2721" />
    <path d="M0 265C92 242 198 258 284 246C318 242 342 248 360 256V420H0V265Z" fill="#171E1A" />

    {/* Open Daybook edition resting in the foreground */}
    <g transform="translate(46 96) rotate(-4 134 90)">
      <rect x="14" y="18" width="240" height="156" rx="16" fill="#23221E" stroke="#3B3933" strokeWidth="2" />
      <line x1="134" y1="28" x2="134" y2="164" stroke="#34322D" strokeWidth="2" />
      <path d="M196 18H212V60L204 52L196 60V18Z" fill="#D95D24" />
      {/* Left page */}
      <rect x="34" y="44" width="44" height="6" rx="3" fill="#5B9BFF" />
      <rect x="34" y="60" width="76" height="6" rx="3" fill="#EAE6DF" />
      <rect x="34" y="76" width="72" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="34" y="87" width="66" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="34" y="98" width="74" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="34" y="109" width="54" height="4.5" rx="2.25" fill="#6F6B63" />
      {/* Right page */}
      <rect x="152" y="76" width="74" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="152" y="87" width="64" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="152" y="98" width="72" height="4.5" rx="2.25" fill="#6F6B63" />
      <rect x="152" y="114" width="72" height="36" rx="8" fill="#2B2924" />
    </g>

    {/* Subtle botanical stems along bottom framing */}
    <path d="M36 420V310" stroke="#394B38" strokeWidth="3" strokeLinecap="round" />
    <circle cx="36" cy="306" r="10" fill="#586F54" />
    <path d="M322 420V296" stroke="#394B38" strokeWidth="3" strokeLinecap="round" />
    <circle cx="322" cy="292" r="11" fill="#6B8263" />
  </svg>
);

const MOSAIC_CELLS: Array<{ x: number; y: number; fill: string }> = [
  { x: 0, y: 12, fill: '#262C22' },
  { x: 12, y: 12, fill: '#333C2D' },
  { x: 24, y: 6, fill: '#2B3226' },
  { x: 36, y: 12, fill: '#3E4A36' },
  { x: 48, y: 18, fill: '#262C22' },
  { x: 60, y: 12, fill: '#333C2D' },
  { x: 72, y: 6, fill: '#45543B' },
  { x: 84, y: 18, fill: '#2B3226' },
  { x: 96, y: 12, fill: '#3E4A36' },
  { x: 108, y: 18, fill: '#262C22' },
  { x: 120, y: 12, fill: '#333C2D' },
  { x: 132, y: 6, fill: '#2B3226' },
  { x: 144, y: 18, fill: '#45543B' },
  { x: 156, y: 12, fill: '#333C2D' },
  { x: 168, y: 18, fill: '#262C22' },
  { x: 180, y: 12, fill: '#3E4A36' },
  { x: 192, y: 6, fill: '#333C2D' },
  { x: 204, y: 18, fill: '#2B3226' },
  { x: 216, y: 12, fill: '#45543B' },
  { x: 228, y: 18, fill: '#262C22' },
];

export const FooterPixelMosaicStrip: React.FC = () => (
  <svg
    viewBox="0 0 1440 32"
    preserveAspectRatio="none"
    className="w-full h-7 block select-none"
    aria-hidden="true"
  >
    <defs>
      <pattern id="daybook-footer-mosaic" width="240" height="32" patternUnits="userSpaceOnUse">
        <rect y="22" width="240" height="10" fill="#1E231B" />
        {MOSAIC_CELLS.map((cell, idx) => (
          <rect key={idx} x={cell.x} y={cell.y} width="12" height="12" fill={cell.fill} />
        ))}
        <rect x="6" y="24" width="12" height="8" fill="#2E3629" />
        <rect x="42" y="24" width="12" height="8" fill="#3A4532" />
        <rect x="90" y="24" width="12" height="8" fill="#2E3629" />
        <rect x="138" y="24" width="12" height="8" fill="#3A4532" />
        <rect x="186" y="24" width="12" height="8" fill="#2E3629" />
        <rect x="222" y="24" width="12" height="8" fill="#3A4532" />
      </pattern>
    </defs>
    <rect width="1440" height="32" fill="url(#daybook-footer-mosaic)" />
  </svg>
);
