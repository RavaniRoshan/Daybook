import React from 'react';

export const DaybookLogoMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Rounded cover */}
    <rect x="2" y="3" width="24" height="22" rx="6" fill="currentColor" />
    {/* Left page */}
    <path
      d="M5.5 6.5C5.5 5.95 5.95 5.5 6.5 5.5H13V22.5H6.5C5.95 22.5 5.5 22.05 5.5 21.5V6.5Z"
      fill="#FFFFFF"
      className="dark:fill-[#171717]"
    />
    {/* Right page */}
    <path
      d="M15 5.5H21.5C22.05 5.5 22.5 5.95 22.5 6.5V21.5C22.5 22.05 22.05 22.5 21.5 22.5H15V5.5Z"
      fill="#F6F4F0"
      className="dark:fill-[#262522]"
    />
    {/* Bookmark ribbon */}
    <path d="M17.5 5.5H20.5V14L19 12.6L17.5 14V5.5Z" fill="#FF5310" />
    {/* Subtle text rules on left page */}
    <rect x="7.5" y="9" width="3.5" height="1.4" rx="0.7" fill="#3784F4" />
    <rect x="7.5" y="12.2" width="3.5" height="1.4" rx="0.7" fill="#C7C3BA" />
    <rect x="7.5" y="15.4" width="2.8" height="1.4" rx="0.7" fill="#C7C3BA" />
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
    {/* Warm paper backdrop */}
    <circle cx="170" cy="205" r="128" fill="#F5F2EB" className="dark:fill-stone-800/50" />

    {/* Floating sealed envelope transitioning into reading card */}
    <g transform="rotate(-11 95 110)">
      <rect x="44" y="68" width="128" height="84" rx="16" fill="#FFFFFF" stroke="#E5E0D6" strokeWidth="2" />
      <path d="M52 78L108 116L164 78" stroke="#3784F4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="152" cy="76" r="12" fill="#FF5310" />
      <path d="M147 76L150.5 79.5L157.5 72.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Open magazine digest card */}
    <g className="folio-float-slow">
      <rect x="72" y="156" width="210" height="164" rx="22" fill="#FFFFFF" stroke="#E5E0D6" strokeWidth="2" />
      {/* Spine */}
      <line x1="177" y1="168" x2="177" y2="308" stroke="#ECE7DD" strokeWidth="2" />
      {/* Bookmark */}
      <path d="M234 156H252V202L243 194L234 202V156Z" fill="#FF5310" />
      {/* Left column prose */}
      <rect x="92" y="182" width="38" height="8" rx="4" fill="#3784F4" />
      <rect x="92" y="202" width="66" height="6" rx="3" fill="#171717" />
      <rect x="92" y="216" width="58" height="6" rx="3" fill="#171717" />
      <rect x="92" y="236" width="68" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="92" y="248" width="62" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="92" y="260" width="66" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="92" y="272" width="48" height="5" rx="2.5" fill="#D5D0C5" />
      {/* Right column prose */}
      <rect x="194" y="216" width="66" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="194" y="228" width="60" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="194" y="240" width="66" height="5" rx="2.5" fill="#D5D0C5" />
      <rect x="194" y="258" width="64" height="32" rx="8" fill="#F6F4F0" />
    </g>

    {/* Ceramic espresso cup */}
    <g transform="translate(230 278)">
      <ellipse cx="44" cy="64" rx="44" ry="12" fill="#EAE4D8" />
      <rect x="16" y="24" width="56" height="40" rx="14" fill="#171717" />
      <path d="M72 32C82 32 86 38 86 44C86 50 82 56 72 56" stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="44" cy="24" rx="28" ry="6" fill="#C68B59" />
      {/* Steam */}
      <path d="M34 12C30 4 38 -2 34 -10" stroke="#D5D0C5" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 14C46 6 54 0 50 -8" stroke="#D5D0C5" strokeWidth="2.5" strokeLinecap="round" />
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
    <circle cx="205" cy="205" r="126" fill="#F5F2EB" className="dark:fill-stone-800/50" />

    {/* Curated writer stack */}
    <g transform="rotate(7 215 170)" className="folio-float-slow">
      {/* Bottom card: COBLY */}
      <rect x="92" y="226" width="212" height="72" rx="18" fill="#FFFFFF" stroke="#E5E0D6" strokeWidth="2" />
      <circle cx="126" cy="262" r="16" fill="#FF7A1A" />
      <text x="126" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">CO</text>
      <rect x="154" y="250" width="94" height="7" rx="3.5" fill="#171717" />
      <rect x="154" y="265" width="68" height="5" rx="2.5" fill="#B8B3A8" />

      {/* Middle card: James Clear */}
      <rect x="76" y="152" width="212" height="72" rx="18" fill="#FFFFFF" stroke="#E5E0D6" strokeWidth="2" />
      <circle cx="110" cy="188" r="16" fill="#F5B442" />
      <text x="110" y="192" textAnchor="middle" fill="#171717" fontSize="11" fontWeight="700">JC</text>
      <rect x="138" y="176" width="106" height="7" rx="3.5" fill="#171717" />
      <rect x="138" y="191" width="76" height="5" rx="2.5" fill="#B8B3A8" />

      {/* Top card: Brain Food */}
      <rect x="98" y="76" width="216" height="76" rx="18" fill="#171717" />
      <circle cx="132" cy="114" r="16" fill="#FF4D4F" />
      <text x="132" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">BF</text>
      <rect x="160" y="101" width="114" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="160" y="117" width="80" height="5" rx="2.5" fill="#848281" />
      <circle cx="292" cy="96" r="10" fill="#17C964" />
      <path d="M288 96L291 99L296 93" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Minimalist reading glasses */}
    <g transform="translate(88 296) rotate(-8)">
      <circle cx="34" cy="24" r="22" fill="#FFFFFF" fillOpacity="0.65" stroke="#171717" strokeWidth="4" />
      <circle cx="102" cy="24" r="22" fill="#FFFFFF" fillOpacity="0.65" stroke="#171717" strokeWidth="4" />
      <path d="M56 22C62 16 74 16 80 22" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 20L0 14" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
      <path d="M124 20L138 14" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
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
    <circle cx="180" cy="160" r="120" fill="#F4F8FE" className="dark:fill-stone-800/60" />

    {/* Quiet mail sheet behind */}
    <g transform="rotate(-6 180 160)">
      <rect x="82" y="76" width="196" height="154" rx="22" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="106" y="104" width="76" height="8" rx="4" fill="#CBD5E1" />
      <rect x="106" y="124" width="142" height="6" rx="3" fill="#E2E8F0" />
      <rect x="106" y="138" width="128" height="6" rx="3" fill="#E2E8F0" />
      <rect x="106" y="152" width="136" height="6" rx="3" fill="#E2E8F0" />
    </g>

    {/* Crisp foreground protective seal card */}
    <g className="folio-float-slow">
      <rect x="110" y="114" width="140" height="122" rx="24" fill="#171717" />
      {/* Lock / Shield emblem */}
      <path
        d="M180 140C193 140 206 144 208 152C210 168 197 183 180 191C163 183 150 168 152 152C154 144 167 140 180 140Z"
        fill="#3784F4"
      />
      <path d="M171 164L177.5 170.5L190 158" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="144" y="206" width="72" height="7" rx="3.5" fill="#474645" />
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
    {/* Warm sunrise arc */}
    <path d="M72 206C72 118 143 48 230 48C317 48 388 118 388 206" fill="#F4EFE4" className="dark:fill-[#25231E]" />

    {/* Desk surface line */}
    <line x1="36" y1="206" x2="424" y2="206" stroke="#DED8CA" strokeWidth="3" strokeLinecap="round" />

    {/* Open Daybook edition */}
    <rect x="118" y="88" width="196" height="118" rx="16" fill="#FFFFFF" stroke="#DED8CA" strokeWidth="2" />
    <line x1="216" y1="98" x2="216" y2="198" stroke="#EFECE4" strokeWidth="2" />
    <path d="M276 88H292V126L284 119L276 126V88Z" fill="#FF5310" />
    <rect x="136" y="110" width="42" height="6" rx="3" fill="#3784F4" />
    <rect x="136" y="126" width="62" height="6" rx="3" fill="#171717" />
    <rect x="136" y="142" width="58" height="4.5" rx="2.25" fill="#D5D0C5" />
    <rect x="136" y="153" width="62" height="4.5" rx="2.25" fill="#D5D0C5" />
    <rect x="136" y="164" width="52" height="4.5" rx="2.25" fill="#D5D0C5" />
    <rect x="234" y="138" width="60" height="4.5" rx="2.25" fill="#D5D0C5" />
    <rect x="234" y="149" width="54" height="4.5" rx="2.25" fill="#D5D0C5" />
    <rect x="234" y="160" width="62" height="4.5" rx="2.25" fill="#D5D0C5" />

    {/* Warm coffee mug */}
    <rect x="336" y="154" width="44" height="52" rx="10" fill="#171717" />
    <path d="M380 165C388 165 391 171 391 177C391 183 388 189 380 189" stroke="#171717" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M352 142C349 135 356 130 353 123" stroke="#D5D0C5" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M366 144C363 137 370 132 367 125" stroke="#D5D0C5" strokeWidth="2.5" strokeLinecap="round" />

    {/* Floating writer badge */}
    <circle cx="88" cy="144" r="22" fill="#F5B442" />
    <text x="88" y="149" textAnchor="middle" fill="#171717" fontSize="13" fontWeight="700">JC</text>
    <circle cx="358" cy="96" r="18" fill="#FF4D4F" />
    <text x="358" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">BF</text>
  </svg>
);
