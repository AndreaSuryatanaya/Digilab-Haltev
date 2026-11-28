import React from 'react';
import { ServiceSlug } from '../data/siteConfig';

export function ServiceIcon({ slug, className = 'w-12 h-12' }: { slug: ServiceSlug; className?: string }) {
  switch (slug) {
    case 'product-design':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="14" width="38" height="36" rx="6" fill="#E6F2FF" stroke="#14171A" strokeWidth="2.5" />
          <rect x="18" y="20" width="26" height="22" rx="3" fill="#FFFFFF" stroke="#14171A" strokeWidth="2" />
          <path d="M23 33C26 27 33 25 39 30" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="23" cy="33" r="2.5" fill="#00C2FF" stroke="#14171A" strokeWidth="1.5" />
          <path d="M41 11L51 21L33 39L22 41L24 30L41 11Z" fill="#FFD166" stroke="#14171A" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M37 15L47 25" stroke="#14171A" strokeWidth="2" />
        </svg>
      );
    case 'build-applications':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="14" width="38" height="26" rx="4" fill="#FFD166" stroke="#14171A" strokeWidth="2.5" />
          <rect x="18" y="18" width="30" height="18" rx="2" fill="#FFFFFF" stroke="#14171A" strokeWidth="1.8" />
          <path d="M10 42H56L52 48H14L10 42Z" fill="#00C2FF" stroke="#14171A" strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="8" y="24" width="18" height="28" rx="4" fill="#0066FF" stroke="#14171A" strokeWidth="2.3" />
          <path d="M14 35L11.5 38L14 41M20 35L22.5 38L20 41" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 24L27 27L30 30M36 24L39 27L36 30" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'modernize-applications':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="14" width="24" height="38" rx="5" fill="#00C2FF" stroke="#14171A" strokeWidth="2.5" />
          <rect x="24" y="20" width="16" height="24" rx="2" fill="#FFFFFF" stroke="#14171A" strokeWidth="1.8" />
          <circle cx="19" cy="20" r="8" fill="#FF7A59" stroke="#14171A" strokeWidth="2.2" />
          <circle cx="19" cy="20" r="3" fill="#FFFFFF" stroke="#14171A" strokeWidth="1.8" />
          <path d="M47 26V14M47 14L43 18M47 14L51 18" stroke="#0066FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 44V34M14 34L10.5 37.5M14 34L17.5 37.5" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 30L26.5 32.5L29 35M35 30L37.5 32.5L35 35" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tech-training-consulting':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="25" r="14" stroke="#00C2FF" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M32 13C26.48 13 22 17.48 22 23C22 26.8 24.1 30.1 27.2 31.8V36H36.8V31.8C39.9 30.1 42 26.8 42 23C42 17.48 37.52 13 32 13Z" fill="#FFD166" stroke="#14171A" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28 40H36" stroke="#14171A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M18 48H39L48 42" stroke="#14171A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="24" r="2.5" fill="#0066FF" />
          <circle cx="48" cy="24" r="2.5" fill="#FF7A59" />
          <circle cx="32" cy="9" r="2.5" fill="#00C2FF" />
        </svg>
      );
  }
}

export function ProjectsBentoIllustration() {
  return (
    <svg viewBox="0 0 240 165" fill="none" className="w-full max-w-[235px] h-auto" aria-hidden="true">
      {/* Decorative dots */}
      <g fill="#00C2FF" opacity="0.65">
        <circle cx="16" cy="130" r="2" /><circle cx="24" cy="130" r="2" /><circle cx="32" cy="130" r="2" />
        <circle cx="16" cy="138" r="2" /><circle cx="24" cy="138" r="2" /><circle cx="32" cy="138" r="2" />
        <circle cx="16" cy="146" r="2" /><circle cx="24" cy="146" r="2" /><circle cx="32" cy="146" r="2" />
      </g>
      <g fill="#FF7A59" opacity="0.7">
        <circle cx="204" cy="22" r="2" /><circle cx="212" cy="22" r="2" /><circle cx="220" cy="22" r="2" />
        <circle cx="204" cy="30" r="2" /><circle cx="212" cy="30" r="2" /><circle cx="220" cy="30" r="2" />
      </g>
      {/* Phone behind laptop */}
      <rect x="64" y="16" width="56" height="96" rx="8" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.8" />
      <rect x="70" y="24" width="44" height="74" rx="4" fill="#00C2FF" stroke="#14171A" strokeWidth="2" />
      {/* Laptop */}
      <path d="M84 44H198L188 124H74L84 44Z" fill="#FF7A59" stroke="#14171A" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M92 52H188L180 116H84L92 52Z" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M52 126H192L182 146H42L52 126Z" fill="#FF7A59" stroke="#14171A" strokeWidth="2.8" strokeLinejoin="round" />
      <rect x="104" y="132" width="28" height="8" rx="2" fill="#FFD166" stroke="#14171A" strokeWidth="1.8" />
      {/* Inside laptop workflow */}
      <rect x="116" y="70" width="38" height="22" rx="4" fill="#FFD166" stroke="#14171A" strokeWidth="2" />
      <rect x="158" y="62" width="20" height="10" rx="3" fill="#0066FF" stroke="#14171A" strokeWidth="1.8" />
      <rect x="156" y="88" width="20" height="10" rx="3" fill="#00C2FF" stroke="#14171A" strokeWidth="1.8" />
      <path d="M100 104L114 90" stroke="#0066FF" strokeWidth="3.5" strokeLinecap="round" />
      {/* Play badge */}
      <rect x="12" y="20" width="42" height="42" rx="10" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.6" />
      <path d="M25 29L43 41L25 53V29Z" fill="#0066FF" stroke="#14171A" strokeWidth="2" strokeLinejoin="round" />
      {/* App Store badge */}
      <rect x="14" y="72" width="42" height="42" rx="10" fill="#00C2FF" stroke="#14171A" strokeWidth="2.6" />
      <path d="M35 81L25 103M35 81L45 103M28 97H42" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      {/* Web globe badge */}
      <rect x="152" y="16" width="46" height="46" rx="10" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.6" />
      <circle cx="175" cy="39" r="14" fill="#00C2FF" stroke="#14171A" strokeWidth="2.2" />
      <ellipse cx="175" cy="39" rx="6" ry="14" stroke="#14171A" strokeWidth="1.8" />
      <path d="M161 39H189" stroke="#14171A" strokeWidth="1.8" />
    </svg>
  );
}

export function ClientsHandshakeIllustration() {
  return (
    <svg viewBox="0 0 240 180" fill="none" className="w-full max-w-[235px] h-auto" aria-hidden="true">
      {/* Dark slate horizon arc */}
      <path d="M0 130C65 92 175 92 240 130V180H0V130Z" fill="#0E2244" />
      {/* Sparkles & flying sheets */}
      <path d="M40 52L44 43L48 52L57 56L48 60L44 69L40 60L31 56L40 52Z" fill="#FFD166" />
      <path d="M188 46L191 39L194 46L201 49L194 52L191 59L188 52L181 49L188 46Z" fill="#FFD166" />
      <path d="M22 145L25 138L28 145L35 148L28 151L25 158L22 151L15 148L22 145Z" fill="#FFD166" />
      <path d="M36 74L72 62L82 88L46 98L36 74Z" fill="#FFD166" stroke="#0066FF" strokeWidth="2" />
      <path d="M168 62L204 72L192 98L158 88L168 62Z" fill="#FFD166" stroke="#0066FF" strokeWidth="2" />
      <path d="M138 144L176 138L188 164L148 168L138 144Z" fill="#FFFFFF" stroke="#FFD166" strokeWidth="2.5" />
      <path d="M42 150L78 142L90 166L54 170L42 150Z" fill="#FFFFFF" stroke="#FFD166" strokeWidth="2.5" />
      {/* Handshake */}
      <path d="M72 104C82 86 106 80 124 92L152 112C158 116 156 126 148 128L128 134L92 126L72 104Z" fill="#FF7A59" stroke="#14171A" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M164 104C154 86 132 82 116 94L92 116C88 120 92 128 100 130L128 144C136 148 146 144 150 136L164 104Z" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M104 128L114 118M112 134L122 124M120 140L130 130" stroke="#14171A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function DownloadsIllustration() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="w-24 h-20 shrink-0" aria-hidden="true">
      <rect x="14" y="8" width="24" height="24" rx="6" transform="rotate(-14 14 8)" fill="#FFFFFF" stroke="#14171A" strokeWidth="2" />
      <path d="M22 14L31 18L24 25L22 14Z" fill="#0066FF" />
      <rect x="74" y="4" width="24" height="24" rx="6" transform="rotate(14 74 4)" fill="#00C2FF" stroke="#14171A" strokeWidth="2" />
      <path d="M84 12L78 24M84 12L90 24M80 20H88" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 56H82C90 56 96 50 96 42C96 34 89 28 81 29C78 20 69 14 58 14C46 14 36 22 35 33C26 34 20 40 20 47C20 52 24 56 30 56Z" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.4" />
      <path d="M51 38H65V56H74L58 76L42 56H51V38Z" fill="#FFB703" stroke="#14171A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M28 60V74M40 62V78M76 62V78M88 60V74" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function RatingsIllustration() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="w-24 h-20 shrink-0" aria-hidden="true">
      <path d="M18 72V18M18 18L13 24M18 18L23 24" stroke="#14171A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[16, 30, 44, 58, 72].map((y) => (
        <path
          key={y}
          d={`M34 ${y - 6}L36 ${y - 2}L40 ${y - 2}L37 ${y + 1}L38 ${y + 5}L34 ${y + 3}L30 ${y + 5}L31 ${y + 1}L28 ${y - 2}L32 ${y - 2}Z`}
          fill="#FFB703"
          stroke="#14171A"
          strokeWidth="1.3"
        />
      ))}
      <circle cx="74" cy="30" r="11" fill="#FDE4CF" stroke="#14171A" strokeWidth="2" />
      <path d="M64 26C65 18 82 17 85 26" stroke="#14171A" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 64C56 51 64 46 74 46C84 46 92 51 92 64V76H56V64Z" fill="#FF7A59" stroke="#14171A" strokeWidth="2" />
      <rect x="52" y="42" width="14" height="22" rx="3" fill="#00C2FF" stroke="#14171A" strokeWidth="2" />
    </svg>
  );
}

export function RetentionIllustration() {
  return (
    <svg viewBox="0 0 110 88" fill="none" className="w-24 h-20 shrink-0" aria-hidden="true">
      <rect x="34" y="16" width="40" height="50" rx="4" fill="#FFFFFF" stroke="#14171A" strokeWidth="2.2" />
      <path d="M44 30L48 34L54 27M44 42L48 46L54 39M44 54L48 58L54 51" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 31H68M58 43H68M58 55H68" stroke="#14171A" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 38C18 54 28 74 48 76L46 82L62 72L48 60L47 67C34 65 28 52 32 40" fill="#00C2FF" stroke="#14171A" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M84 48C90 32 80 14 60 12L62 6L46 16L60 28L61 21C74 23 80 35 76 47" fill="#00C2FF" stroke="#14171A" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M68 24L84 10" stroke="#FF7A59" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function TestimonialPeopleGrid() {
  const tiles = [
    { bg: '#C7CEFF', hair: '#14171A', shirt: '#FFD166' },
    { bg: '#FFE89E', hair: '#5C3A21', shirt: '#00C2FF' },
    { bg: '#C7D7FF', hair: '#6A4C93', shirt: '#0066FF' },
    { bg: '#00C2FF', hair: '#14171A', shirt: '#FF7A59' },
    { bg: '#FF8A65', hair: '#3D2B1F', shirt: '#FFE082' },
    { bg: '#00B4D8', hair: '#C0392B', shirt: '#FFFFFF' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 max-w-[270px]" aria-hidden="true">
      {tiles.map((tile, index) => (
        <div
          key={index}
          className="aspect-square rounded-2xl border-2 border-[#14171A] overflow-hidden flex items-end justify-center shadow-xs"
          style={{ backgroundColor: tile.bg }}
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <path d="M12 64C12 49 21 43 32 43C43 43 52 49 52 64" fill={tile.shirt} stroke="#14171A" strokeWidth="2.5" />
            <circle cx="32" cy="28" r="12" fill="#FDE4CF" stroke="#14171A" strokeWidth="2.5" />
            <path d="M20 26C21 16 43 16 44 26" stroke={tile.hair} strokeWidth="6" strokeLinecap="round" />
            <circle cx="28" cy="28" r="1.5" fill="#14171A" />
            <circle cx="36" cy="28" r="1.5" fill="#14171A" />
            <path d="M29 33C31 35 33 35 35 33" stroke="#14171A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export function CtaHandIllustration() {
  return (
    <svg viewBox="0 0 420 280" fill="none" className="w-full max-w-[390px] h-auto" aria-hidden="true">
      {/* Soft pastel blobs behind dome */}
      <ellipse cx="135" cy="145" rx="72" ry="52" fill="#FFEDE5" />
      <ellipse cx="325" cy="148" rx="68" ry="48" fill="#E6F0FF" />
      {/* Offset black shadow dome */}
      <path d="M128 214C128 134 190 72 268 72C312 72 344 104 344 148V214H128Z" transform="translate(-8, 8)" fill="#14171A" />
      {/* Main electric Haltev Cyan/Blue dome */}
      <path d="M124 214C124 134 186 72 264 72C308 72 342 104 342 148V214H124Z" fill="#00C2FF" stroke="#14171A" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Diagonal halftone dots */}
      <g fill="#FF7A59">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2].map((col) => (
            <circle key={`o-${row}-${col}`} cx={84 + row * 12 + col * 4} cy={96 + row * 8 - col * 8} r="3" />
          )),
        )}
      </g>
      <g fill="#FFFFFF">
        {[0, 1, 2, 3, 4, 5].map((row) =>
          [0, 1, 2].map((col) => (
            <circle key={`w-${row}-${col}`} cx={138 + row * 14 + col * 5} cy={136 + row * 10 - col * 9} r="3.2" />
          )),
        )}
      </g>
      {/* Sparkle star */}
      <path d="M132 184L138 202L156 208L138 214L132 232L126 214L108 208L126 202L132 184Z" fill="#FFFFFF" stroke="#14171A" strokeWidth="3" strokeLinejoin="round" />
      {/* Clean outlined snapping/pointing hand */}
      <path
        d="M342 180L292 146C286 142 276 144 274 152C272 158 276 164 282 168L298 178L244 138C236 132 226 136 226 144C226 150 230 156 238 162L276 190L248 182C240 180 234 186 236 194C238 200 244 204 252 206L302 224L342 246V180Z"
        fill="#FFFFFF"
        stroke="#14171A"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClientWordmark({ name }: { name: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-[#1E293B] select-none opacity-85 hover:opacity-100 transition-opacity">
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#EFF6FF] border border-[#0066FF]/15 text-[#0066FF] font-display font-bold text-xs">
        {name.slice(0, 2).toUpperCase()}
      </span>
      <span className="font-display font-bold text-base tracking-tight whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export function FooterContourPattern() {
  return (
    <svg
      viewBox="0 0 1440 240"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-44 opacity-25"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <path
          key={idx}
          d={`M-40 ${160 + idx * 14} C 260 ${80 + idx * 12}, 540 ${230 - idx * 8}, 860 ${155 + idx * 10} C 1120 ${95 + idx * 10}, 1300 ${210 - idx * 6}, 1480 ${145 + idx * 12}`}
          stroke="#475569"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}
