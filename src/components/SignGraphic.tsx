import { clsx } from 'clsx';

/**
 * Renders UK road signs as inline SVG. The designs are simplified, original
 * vector artwork (no third-party image assets) so they are crisp at any size
 * and fully offline. Add new signs by extending the switch below.
 */

const RED = '#d4351c';
const BLUE = '#1d70b8';
const BLACK = '#0b0c0c';
const WHITE = '#ffffff';

function WarningFrame({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <path d="M50 5 L97 90 L3 90 Z" fill={RED} stroke={RED} strokeWidth="4" strokeLinejoin="round" />
      <path d="M50 22 L84 83 L16 83 Z" fill={WHITE} />
      {children}
    </>
  );
}

function ProhibitionFrame({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <circle cx="50" cy="50" r="46" fill={WHITE} stroke={RED} strokeWidth="10" />
      {children}
    </>
  );
}

function MandatoryFrame({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <circle cx="50" cy="50" r="46" fill={BLUE} />
      {children}
    </>
  );
}

function symbolFor(id: string): React.ReactNode {
  switch (id) {
    case 'stop':
      return (
        <>
          <polygon
            points="31,6 69,6 94,31 94,69 69,94 31,94 6,69 6,31"
            fill={RED}
            stroke={WHITE}
            strokeWidth="4"
          />
          <text x="50" y="60" textAnchor="middle" fontSize="24" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            STOP
          </text>
        </>
      );
    case 'give-way':
      return (
        <>
          <path d="M50 92 L6 14 L94 14 Z" fill={WHITE} stroke={RED} strokeWidth="9" strokeLinejoin="round" />
        </>
      );
    case 'no-entry':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={RED} />
          <rect x="22" y="42" width="56" height="16" fill={WHITE} />
        </>
      );
    case 'national-speed-limit':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={WHITE} stroke={BLACK} strokeWidth="6" />
          <line x1="22" y1="78" x2="78" y2="22" stroke={BLACK} strokeWidth="8" />
        </>
      );
    case 'speed-30':
    case 'speed-20':
    case 'speed-40':
    case 'speed-50':
      return (
        <ProhibitionFrame>
          <text x="50" y="68" textAnchor="middle" fontSize="40" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            {id.split('-')[1]}
          </text>
        </ProhibitionFrame>
      );
    case 'no-overtaking':
      return (
        <ProhibitionFrame>
          <rect x="20" y="40" width="26" height="18" rx="3" fill={RED} />
          <rect x="52" y="40" width="26" height="18" rx="3" fill={BLACK} />
        </ProhibitionFrame>
      );
    case 'no-right-turn':
      return (
        <ProhibitionFrame>
          <path d="M38 66 L38 46 L62 46 L62 36 L74 50 L62 64 L62 54 L48 54 L48 66 Z" fill={BLACK} />
          <line x1="20" y1="20" x2="80" y2="80" stroke={RED} strokeWidth="9" />
        </ProhibitionFrame>
      );
    case 'no-u-turn':
      return (
        <ProhibitionFrame>
          <path
            d="M38 70 L38 44 a12 12 0 0 1 24 0 L62 62"
            fill="none"
            stroke={BLACK}
            strokeWidth="7"
          />
          <path d="M54 60 L62 72 L70 60 Z" fill={BLACK} />
          <line x1="20" y1="20" x2="80" y2="80" stroke={RED} strokeWidth="9" />
        </ProhibitionFrame>
      );
    case 'clearway':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={BLUE} stroke={RED} strokeWidth="9" />
          <line x1="24" y1="24" x2="76" y2="76" stroke={RED} strokeWidth="9" />
          <line x1="76" y1="24" x2="24" y2="76" stroke={RED} strokeWidth="9" />
        </>
      );
    case 'turn-left-ahead':
      return (
        <MandatoryFrame>
          {/* White up-arrow rotated to point left */}
          <path d="M44 78 L44 44 L30 44 L50 22 L70 44 L56 44 L56 78 Z" fill={WHITE} transform="rotate(-90 50 50)" />
        </MandatoryFrame>
      );
    case 'ahead-only':
      return (
        <MandatoryFrame>
          <path d="M44 80 L44 44 L30 44 L50 22 L70 44 L56 44 L56 80 Z" fill={WHITE} />
        </MandatoryFrame>
      );
    case 'keep-left':
      return (
        <MandatoryFrame>
          <path d="M44 78 L44 52 L30 52 L50 30 L70 52 L56 52 L56 78 Z" fill={WHITE} transform="rotate(-45 50 54)" />
        </MandatoryFrame>
      );
    case 'mini-roundabout':
      return (
        <MandatoryFrame>
          <path
            d="M50 24 a26 26 0 1 1 -22 12"
            fill="none"
            stroke={WHITE}
            strokeWidth="7"
          />
          <path d="M52 18 L52 32 L40 26 Z" fill={WHITE} />
        </MandatoryFrame>
      );
    case 'roundabout-ahead':
      return (
        <WarningFrame>
          <path d="M50 40 a16 16 0 1 1 -14 8" fill="none" stroke={BLACK} strokeWidth="5" />
          <path d="M52 36 L52 48 L42 43 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'crossroads-ahead':
      return (
        <WarningFrame>
          <rect x="46" y="40" width="8" height="42" fill={BLACK} />
          <rect x="30" y="56" width="40" height="8" fill={BLACK} />
        </WarningFrame>
      );
    case 't-junction':
      return (
        <WarningFrame>
          <rect x="28" y="44" width="44" height="8" fill={BLACK} />
          <rect x="46" y="44" width="8" height="38" fill={BLACK} />
        </WarningFrame>
      );
    case 'bend-right':
      return (
        <WarningFrame>
          <path d="M44 82 L44 56 a14 14 0 0 1 14 -14 L62 42" fill="none" stroke={BLACK} strokeWidth="7" />
          <path d="M56 34 L70 42 L56 50 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'road-narrows':
      return (
        <WarningFrame>
          <line x1="36" y1="82" x2="46" y2="42" stroke={BLACK} strokeWidth="6" />
          <line x1="64" y1="82" x2="54" y2="42" stroke={BLACK} strokeWidth="6" />
        </WarningFrame>
      );
    case 'slippery-road':
      return (
        <WarningFrame>
          <rect x="42" y="44" width="16" height="30" rx="3" fill={BLACK} />
          <path d="M30 78 q8 -8 0 -16 q-8 -8 0 -16" fill="none" stroke={BLACK} strokeWidth="4" />
          <path d="M70 78 q-8 -8 0 -16 q8 -8 0 -16" fill="none" stroke={BLACK} strokeWidth="4" />
        </WarningFrame>
      );
    case 'children':
      return (
        <WarningFrame>
          <circle cx="42" cy="46" r="5" fill={BLACK} />
          <path d="M42 51 L42 68 M42 56 L34 64 M42 56 L50 64 M42 68 L36 80 M42 68 L48 80" stroke={BLACK} strokeWidth="4" fill="none" />
          <circle cx="60" cy="50" r="5" fill={BLACK} />
          <path d="M60 55 L60 70 M60 60 L52 66 M60 60 L68 66 M60 70 L55 81 M60 70 L65 81" stroke={BLACK} strokeWidth="4" fill="none" />
        </WarningFrame>
      );
    case 'level-crossing-gate':
      return (
        <WarningFrame>
          <rect x="26" y="52" width="48" height="7" fill={BLACK} />
          <rect x="28" y="44" width="6" height="34" fill={BLACK} />
        </WarningFrame>
      );
    case 'two-way-traffic':
      return (
        <WarningFrame>
          <path d="M40 46 L40 74 L34 74 L43 84 L52 74 L46 74 L46 46 Z" fill={BLACK} />
          <path d="M60 84 L60 56 L54 56 L63 46 L72 56 L66 56 L66 84 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'traffic-signals':
      return (
        <WarningFrame>
          <rect x="42" y="40" width="16" height="40" rx="4" fill={BLACK} />
          <circle cx="50" cy="48" r="4" fill={RED} />
          <circle cx="50" cy="60" r="4" fill="#ffbf47" />
          <circle cx="50" cy="72" r="4" fill="#00703c" />
        </WarningFrame>
      );
    case 'one-way':
      return (
        <>
          <rect x="6" y="32" width="88" height="36" rx="4" fill={BLUE} />
          <path d="M30 50 L62 50 M62 50 L54 42 M62 50 L54 58" stroke={WHITE} strokeWidth="6" fill="none" />
        </>
      );
    case 'parking':
      return (
        <>
          <rect x="14" y="14" width="72" height="72" rx="8" fill={BLUE} />
          <text x="50" y="72" textAnchor="middle" fontSize="58" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            P
          </text>
        </>
      );
    default:
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="8" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="3" />
          <text x="50" y="54" textAnchor="middle" fontSize="9" fill="#6b7280" fontFamily="system-ui, sans-serif">
            {id}
          </text>
        </>
      );
  }
}

export function SignGraphic({
  signId,
  className,
  title,
}: {
  signId: string;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={clsx('block', className)}
      role="img"
      aria-label={title ?? signId}
    >
      {title ? <title>{title}</title> : null}
      {symbolFor(signId)}
    </svg>
  );
}
