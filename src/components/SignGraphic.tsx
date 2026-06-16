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

function InfoRect({ children, fill = BLUE }: { children?: React.ReactNode; fill?: string }) {
  return (
    <>
      <rect x="8" y="20" width="84" height="60" rx="6" fill={fill} />
      {children}
    </>
  );
}

/** Reusable bicycle silhouette (used by cycle signs), drawn in the given colour. */
function bicycle(color: string): React.ReactNode {
  return (
    <>
      <circle cx="34" cy="62" r="12" fill="none" stroke={color} strokeWidth="4" />
      <circle cx="66" cy="62" r="12" fill="none" stroke={color} strokeWidth="4" />
      <path d="M34 62 L48 62 L40 44 M48 62 L60 44 L66 62 M40 44 L62 44" fill="none" stroke={color} strokeWidth="4" />
      <line x1="58" y1="40" x2="66" y2="40" stroke={color} strokeWidth="4" />
    </>
  );
}

/** Reusable walking-pedestrian figure, centred at (cx) with head at (top). */
function pedestrian(color: string, cx: number, top: number): React.ReactNode {
  return (
    <>
      <circle cx={cx} cy={top} r="5" fill={color} />
      <path
        d={`M${cx} ${top + 5} L${cx} ${top + 22} M${cx} ${top + 11} L${cx - 8} ${top + 18} M${cx} ${top + 11} L${cx + 8} ${top + 16} M${cx} ${top + 22} L${cx - 6} ${top + 36} M${cx} ${top + 22} L${cx + 6} ${top + 36}`}
        stroke={color}
        strokeWidth="4"
        fill="none"
      />
    </>
  );
}

/** Stylised UK motorway pictogram (a bridge over a road). */
function motorwaySymbol(color: string): React.ReactNode {
  return (
    <>
      <path d="M30 74 L40 40 L60 40 L70 74 Z" fill={color} />
      <rect x="44" y="40" width="12" height="34" fill={BLUE} />
      <rect x="26" y="34" width="48" height="8" fill={color} />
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
    case 'speed-60':
    case 'speed-70':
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
    case 'minimum-speed':
      return (
        <MandatoryFrame>
          <text x="50" y="64" textAnchor="middle" fontSize="36" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            30
          </text>
        </MandatoryFrame>
      );
    case 'no-left-turn':
      return (
        <ProhibitionFrame>
          <g transform="translate(100 0) scale(-1 1)">
            <path d="M38 66 L38 46 L62 46 L62 36 L74 50 L62 64 L62 54 L48 54 L48 66 Z" fill={BLACK} />
          </g>
          <line x1="80" y1="20" x2="20" y2="80" stroke={RED} strokeWidth="9" />
        </ProhibitionFrame>
      );
    case 'no-motor-vehicles':
      return (
        <ProhibitionFrame>
          {/* Car */}
          <path d="M22 58 L26 48 L44 48 L50 56 L54 56 L54 62 L22 62 Z" fill={BLACK} />
          <circle cx="30" cy="63" r="4" fill={BLACK} />
          <circle cx="48" cy="63" r="4" fill={BLACK} />
          {/* Motorcycle */}
          <circle cx="60" cy="40" r="6" fill="none" stroke={BLACK} strokeWidth="3" />
          <circle cx="78" cy="40" r="6" fill="none" stroke={BLACK} strokeWidth="3" />
          <path d="M60 40 L70 34 L76 40" fill="none" stroke={BLACK} strokeWidth="3" />
        </ProhibitionFrame>
      );
    case 'no-goods-vehicles':
      return (
        <ProhibitionFrame>
          {/* Lorry */}
          <rect x="20" y="42" width="34" height="20" fill={BLACK} />
          <path d="M54 50 L66 50 L74 58 L74 62 L54 62 Z" fill={BLACK} />
          <circle cx="32" cy="64" r="5" fill={BLACK} />
          <circle cx="64" cy="64" r="5" fill={BLACK} />
        </ProhibitionFrame>
      );
    case 'no-cycling':
      return (
        <ProhibitionFrame>
          {bicycle(BLACK)}
          <line x1="20" y1="20" x2="80" y2="80" stroke={RED} strokeWidth="8" />
        </ProhibitionFrame>
      );
    case 'no-pedestrians':
      return (
        <ProhibitionFrame>
          {pedestrian(BLACK, 50, 30)}
          <line x1="20" y1="20" x2="80" y2="80" stroke={RED} strokeWidth="8" />
        </ProhibitionFrame>
      );
    case 'no-waiting':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={BLUE} stroke={RED} strokeWidth="9" />
          <line x1="76" y1="24" x2="24" y2="76" stroke={RED} strokeWidth="9" />
        </>
      );
    case 'weight-limit':
      return (
        <ProhibitionFrame>
          <text x="50" y="58" textAnchor="middle" fontSize="26" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            7.5
          </text>
          <text x="50" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            T
          </text>
        </ProhibitionFrame>
      );
    case 'height-limit':
      return (
        <ProhibitionFrame>
          <path d="M50 22 L44 30 L56 30 Z" fill={BLACK} />
          <path d="M50 78 L44 70 L56 70 Z" fill={BLACK} />
          <line x1="50" y1="28" x2="50" y2="72" stroke={BLACK} strokeWidth="3" />
          <rect x="30" y="48" width="40" height="16" fill={WHITE} />
          <text x="50" y="61" textAnchor="middle" fontSize="16" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            4.4m
          </text>
        </ProhibitionFrame>
      );
    case 'width-limit':
      return (
        <ProhibitionFrame>
          <path d="M22 50 L30 44 L30 56 Z" fill={BLACK} />
          <path d="M78 50 L70 44 L70 56 Z" fill={BLACK} />
          <line x1="28" y1="50" x2="72" y2="50" stroke={BLACK} strokeWidth="3" />
          <rect x="34" y="42" width="32" height="16" fill={WHITE} />
          <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            2.0m
          </text>
        </ProhibitionFrame>
      );
    case 'give-priority-oncoming':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={WHITE} stroke={RED} strokeWidth="8" />
          {/* Large black arrow (oncoming has priority shown larger) pointing down */}
          <path d="M58 24 L58 60 L66 60 L56 76 L46 60 L54 60 L54 24 Z" fill={BLACK} />
          {/* Small red arrow pointing up = your direction must give way */}
          <path d="M40 76 L40 48 L34 48 L42 36 L50 48 L44 48 L44 76 Z" fill={RED} />
        </>
      );
    case 'turn-right-ahead':
      return (
        <MandatoryFrame>
          <path d="M44 78 L44 44 L30 44 L50 22 L70 44 L56 44 L56 78 Z" fill={WHITE} transform="rotate(90 50 50)" />
        </MandatoryFrame>
      );
    case 'keep-right':
      return (
        <MandatoryFrame>
          <path d="M44 78 L44 52 L30 52 L50 30 L70 52 L56 52 L56 78 Z" fill={WHITE} transform="rotate(45 50 54)" />
        </MandatoryFrame>
      );
    case 'pass-either-side':
      return (
        <MandatoryFrame>
          <path d="M40 78 L40 52 L30 52 L46 30 L46 78 Z" fill={WHITE} />
          <path d="M60 78 L60 52 L70 52 L54 30 L54 78 Z" fill={WHITE} />
        </MandatoryFrame>
      );
    case 'route-cycles-only':
      return <MandatoryFrame>{bicycle(WHITE)}</MandatoryFrame>;

    case 'bend-left':
      return (
        <WarningFrame>
          <g transform="translate(100 0) scale(-1 1)">
            <path d="M44 82 L44 56 a14 14 0 0 1 14 -14 L62 42" fill="none" stroke={BLACK} strokeWidth="7" />
            <path d="M56 34 L70 42 L56 50 Z" fill={BLACK} />
          </g>
        </WarningFrame>
      );
    case 'double-bend':
      return (
        <WarningFrame>
          <path d="M52 82 L52 64 a10 10 0 0 0 -10 -10 a10 10 0 0 1 -10 -10 L32 42" fill="none" stroke={BLACK} strokeWidth="7" />
          <path d="M26 34 L40 42 L26 50 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'steep-hill-downwards':
      return (
        <WarningFrame>
          <line x1="28" y1="46" x2="74" y2="78" stroke={BLACK} strokeWidth="6" />
          <line x1="28" y1="78" x2="74" y2="78" stroke={BLACK} strokeWidth="3" />
          <text x="40" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            10%
          </text>
        </WarningFrame>
      );
    case 'steep-hill-upwards':
      return (
        <WarningFrame>
          <line x1="28" y1="78" x2="74" y2="46" stroke={BLACK} strokeWidth="6" />
          <line x1="28" y1="78" x2="74" y2="78" stroke={BLACK} strokeWidth="3" />
          <text x="60" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            10%
          </text>
        </WarningFrame>
      );
    case 'road-humps':
      return (
        <WarningFrame>
          <line x1="22" y1="74" x2="78" y2="74" stroke={BLACK} strokeWidth="4" />
          <path d="M36 74 Q50 50 64 74" fill="none" stroke={BLACK} strokeWidth="6" />
        </WarningFrame>
      );
    case 'hump-bridge':
      return (
        <WarningFrame>
          <path d="M24 76 Q50 38 76 76" fill="none" stroke={BLACK} strokeWidth="6" />
        </WarningFrame>
      );
    case 'pedestrian-crossing':
      return (
        <WarningFrame>
          {pedestrian(BLACK, 52, 34)}
          <rect x="26" y="78" width="6" height="6" fill={BLACK} />
          <rect x="38" y="78" width="6" height="6" fill={BLACK} />
          <rect x="50" y="78" width="6" height="6" fill={BLACK} />
          <rect x="62" y="78" width="6" height="6" fill={BLACK} />
        </WarningFrame>
      );
    case 'cyclists':
      return <WarningFrame>{bicycle(BLACK)}</WarningFrame>;
    case 'wild-animals':
      return (
        <WarningFrame>
          {/* Leaping deer (simplified) */}
          <path d="M34 78 L40 58 L36 48 L42 40 L44 32 L48 38 L46 46 L56 52 L66 50 L70 56 L60 60 L58 78 L54 78 L56 62 L48 60 L44 78 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'cattle':
      return (
        <WarningFrame>
          {/* Cow (simplified) */}
          <path d="M30 78 L30 56 L34 50 L30 46 L34 44 L40 50 L60 50 L66 44 L70 46 L66 50 L70 56 L70 78 L64 78 L64 60 L36 60 L36 78 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'accompanied-horses':
      return (
        <WarningFrame>
          {/* Horse with rider (simplified) */}
          <path d="M30 78 L34 56 L40 48 L52 48 L56 40 L62 40 L58 50 L66 56 L66 78 L60 78 L60 58 L44 58 L40 78 Z" fill={BLACK} />
          <circle cx="50" cy="34" r="5" fill={BLACK} />
        </WarningFrame>
      );
    case 'falling-rocks':
      return (
        <WarningFrame>
          <line x1="30" y1="40" x2="30" y2="80" stroke={BLACK} strokeWidth="5" />
          <path d="M30 44 L52 58 L68 76" fill="none" stroke={BLACK} strokeWidth="4" />
          <circle cx="46" cy="60" r="5" fill={BLACK} />
          <circle cx="60" cy="72" r="6" fill={BLACK} />
          <circle cx="56" cy="50" r="4" fill={BLACK} />
        </WarningFrame>
      );
    case 'side-winds':
      return (
        <WarningFrame>
          <line x1="34" y1="40" x2="34" y2="80" stroke={BLACK} strokeWidth="4" />
          <path d="M34 44 L70 40 L66 52 L70 60 L34 56 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'tunnel-ahead':
      return (
        <WarningFrame>
          <path d="M32 80 L32 56 a18 18 0 0 1 36 0 L68 80 Z" fill={BLACK} />
          <path d="M40 80 L40 58 a10 10 0 0 1 20 0 L60 80 Z" fill={WHITE} />
        </WarningFrame>
      );
    case 'traffic-queues':
      return (
        <WarningFrame>
          <rect x="40" y="40" width="20" height="12" rx="3" fill={BLACK} />
          <rect x="40" y="56" width="20" height="12" rx="3" fill={BLACK} />
          <rect x="40" y="72" width="20" height="10" rx="3" fill={BLACK} />
        </WarningFrame>
      );
    case 'trams':
      return (
        <WarningFrame>
          <rect x="36" y="42" width="28" height="36" rx="4" fill={BLACK} />
          <rect x="40" y="48" width="20" height="12" fill={WHITE} />
          <line x1="50" y1="30" x2="50" y2="42" stroke={BLACK} strokeWidth="3" />
          <circle cx="44" cy="82" r="3" fill={BLACK} />
          <circle cx="56" cy="82" r="3" fill={BLACK} />
        </WarningFrame>
      );
    case 'level-crossing-no-gate':
      return (
        <WarningFrame>
          {/* Steam locomotive (simplified) */}
          <rect x="30" y="56" width="34" height="16" fill={BLACK} />
          <rect x="56" y="44" width="10" height="28" fill={BLACK} />
          <rect x="36" y="48" width="8" height="8" fill={BLACK} />
          <circle cx="38" cy="76" r="4" fill={BLACK} />
          <circle cx="54" cy="76" r="4" fill={BLACK} />
        </WarningFrame>
      );
    case 'loose-chippings':
      return (
        <WarningFrame>
          <rect x="32" y="52" width="26" height="12" rx="3" fill={BLACK} />
          <circle cx="36" cy="68" r="3" fill={BLACK} />
          <circle cx="58" cy="68" r="3" fill={BLACK} />
          <circle cx="66" cy="58" r="2.5" fill={BLACK} />
          <circle cx="70" cy="68" r="2.5" fill={BLACK} />
          <circle cx="62" cy="70" r="2" fill={BLACK} />
        </WarningFrame>
      );
    case 'roadworks':
      return (
        <WarningFrame>
          {/* Worker digging */}
          <circle cx="44" cy="40" r="5" fill={BLACK} />
          <path d="M44 45 L44 62 M44 50 L56 56 M44 62 L38 80 M44 62 L50 80" stroke={BLACK} strokeWidth="4" fill="none" />
          <line x1="54" y1="44" x2="60" y2="74" stroke={BLACK} strokeWidth="3" />
          <path d="M58 70 L70 78 L66 82 L54 76 Z" fill={BLACK} />
        </WarningFrame>
      );

    case 'motorway':
      return <InfoRect>{motorwaySymbol(WHITE)}</InfoRect>;
    case 'end-motorway':
      return (
        <InfoRect>
          {motorwaySymbol(WHITE)}
          <line x1="14" y1="74" x2="86" y2="26" stroke={RED} strokeWidth="6" />
        </InfoRect>
      );
    case 'no-through-road':
      return (
        <InfoRect>
          <rect x="46" y="44" width="8" height="30" fill={WHITE} />
          <rect x="34" y="34" width="32" height="10" fill={RED} />
        </InfoRect>
      );
    case 'hospital':
      return (
        <InfoRect>
          <text x="50" y="62" textAnchor="middle" fontSize="36" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            H
          </text>
        </InfoRect>
      );
    case 'tourist-information':
      return (
        <InfoRect fill="#6f4a8e">
          <text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="800" fill={WHITE} fontFamily="Georgia, serif" fontStyle="italic">
            i
          </text>
        </InfoRect>
      );
    case 'ring-road':
      return (
        <InfoRect>
          <circle cx="50" cy="50" r="20" fill="none" stroke={WHITE} strokeWidth="5" />
          <text x="50" y="59" textAnchor="middle" fontSize="22" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            R
          </text>
        </InfoRect>
      );
    case 'priority-over-oncoming':
      return (
        <InfoRect>
          <path d="M44 76 L44 40 L36 40 L46 24 L56 40 L48 40 L48 76 Z" fill={WHITE} />
          <path d="M58 24 L58 56 L52 56 L60 70 L68 56 L62 56 L62 24 Z" fill={RED} />
        </InfoRect>
      );

    // --- Batch 3: regulatory ---
    case 'no-overtaking-goods':
      return (
        <ProhibitionFrame>
          {/* Two lorries side by side */}
          <rect x="16" y="42" width="22" height="14" fill={RED} />
          <path d="M38 48 L46 48 L50 54 L50 56 L38 56 Z" fill={RED} />
          <rect x="52" y="42" width="22" height="14" fill={BLACK} />
          <path d="M74 48 L80 48 L84 54 L84 56 L74 56 Z" fill={BLACK} />
        </ProhibitionFrame>
      );
    case 'end-speed-limit':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={WHITE} stroke={BLACK} strokeWidth="5" strokeDasharray="8 5" />
        </>
      );
    case 'bus-lane':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
          <text x="50" y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            BUS
          </text>
          <text x="50" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            LANE
          </text>
          <path d="M30 74 L50 84 L70 74" fill="none" stroke={BLACK} strokeWidth="4" />
        </>
      );
    case 'contraflow-bus-lane':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
          <text x="50" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            BUS
          </text>
          <text x="50" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            ONLY
          </text>
          <path d="M30 64 L50 74 L70 64" fill="none" stroke={BLACK} strokeWidth="4" transform="rotate(180 50 69)" />
        </>
      );
    case 'no-buses':
      return (
        <ProhibitionFrame>
          {/* Bus silhouette */}
          <rect x="20" y="38" width="60" height="26" rx="4" fill={BLACK} />
          <rect x="24" y="43" width="16" height="12" fill={WHITE} />
          <rect x="44" y="43" width="16" height="12" fill={WHITE} />
          <circle cx="32" cy="67" r="5" fill={BLACK} />
          <circle cx="68" cy="67" r="5" fill={BLACK} />
        </ProhibitionFrame>
      );
    case 'controlled-parking-zone':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={BLUE} />
          <text x="50" y="48" textAnchor="middle" fontSize="22" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            CPZ
          </text>
          <text x="50" y="68" textAnchor="middle" fontSize="11" fill={WHITE} fontFamily="system-ui, sans-serif">
            CONTROLLED
          </text>
          <text x="50" y="82" textAnchor="middle" fontSize="11" fill={WHITE} fontFamily="system-ui, sans-serif">
            PARKING ZONE
          </text>
        </>
      );
    case 'urban-clearway':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={WHITE} stroke={RED} strokeWidth="8" />
          {/* Diagonal cross in red */}
          <line x1="26" y1="26" x2="74" y2="74" stroke={RED} strokeWidth="8" />
          <line x1="74" y1="26" x2="26" y2="74" stroke={RED} strokeWidth="8" />
          <circle cx="50" cy="50" r="10" fill={WHITE} />
          <text x="50" y="54" textAnchor="middle" fontSize="10" fontWeight="800" fill={RED} fontFamily="system-ui, sans-serif">
            MON–SAT
          </text>
        </>
      );

    // --- Batch 3: warnings ---
    case 'road-narrows-right':
      return (
        <WarningFrame>
          <line x1="32" y1="82" x2="42" y2="42" stroke={BLACK} strokeWidth="6" />
          <line x1="68" y1="42" x2="68" y2="82" stroke={BLACK} strokeWidth="6" />
        </WarningFrame>
      );
    case 'road-narrows-left':
      return (
        <WarningFrame>
          <line x1="32" y1="42" x2="32" y2="82" stroke={BLACK} strokeWidth="6" />
          <line x1="68" y1="82" x2="58" y2="42" stroke={BLACK} strokeWidth="6" />
        </WarningFrame>
      );
    case 'staggered-junction':
      return (
        <WarningFrame>
          <rect x="46" y="40" width="8" height="42" fill={BLACK} />
          <rect x="26" y="52" width="22" height="8" fill={BLACK} />
          <rect x="52" y="64" width="22" height="8" fill={BLACK} />
        </WarningFrame>
      );
    case 'y-junction':
      return (
        <WarningFrame>
          <line x1="50" y1="82" x2="50" y2="56" stroke={BLACK} strokeWidth="7" />
          <line x1="50" y1="56" x2="32" y2="40" stroke={BLACK} strokeWidth="7" />
          <line x1="50" y1="56" x2="68" y2="40" stroke={BLACK} strokeWidth="7" />
        </WarningFrame>
      );
    case 'ford':
      return (
        <WarningFrame>
          <text x="50" y="72" textAnchor="middle" fontSize="28" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            FORD
          </text>
          {/* Water ripple */}
          <path d="M28 54 q6 -8 12 0 q6 8 12 0 q6 -8 12 0" fill="none" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'quayside':
      return (
        <WarningFrame>
          {/* Car driving off edge */}
          <rect x="38" y="52" width="28" height="14" rx="3" fill={BLACK} />
          <path d="M42 52 L46 44 L60 44 L64 52 Z" fill={BLACK} />
          <line x1="26" y1="66" x2="74" y2="66" stroke={BLACK} strokeWidth="4" />
          {/* Wavy water below */}
          <path d="M28 74 q5 -6 10 0 q5 6 10 0 q5 -6 10 0 q5 6 6 0" fill="none" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'opening-bridge':
      return (
        <WarningFrame>
          {/* Bridge halves lifting */}
          <line x1="26" y1="68" x2="50" y2="68" stroke={BLACK} strokeWidth="5" />
          <line x1="50" y1="68" x2="74" y2="68" stroke={BLACK} strokeWidth="5" />
          <path d="M38 68 L34 50" stroke={BLACK} strokeWidth="4" />
          <path d="M62 68 L66 50" stroke={BLACK} strokeWidth="4" />
          <path d="M50 68 L44 44 L50 46 L56 44 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'soft-verges':
      return (
        <WarningFrame>
          <text x="50" y="60" textAnchor="middle" fontSize="14" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            SOFT
          </text>
          <text x="50" y="76" textAnchor="middle" fontSize="14" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            VERGES
          </text>
        </WarningFrame>
      );
    case 'uneven-road':
      return (
        <WarningFrame>
          <line x1="28" y1="74" x2="72" y2="74" stroke={BLACK} strokeWidth="4" />
          <path d="M28 74 L38 58 L50 68 L62 50 L72 60" fill="none" stroke={BLACK} strokeWidth="5" />
        </WarningFrame>
      );
    case 'ice':
      return (
        <WarningFrame>
          <text x="50" y="66" textAnchor="middle" fontSize="32" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            ICE
          </text>
          {/* Snowflake rays */}
          <line x1="50" y1="40" x2="50" y2="46" stroke={BLACK} strokeWidth="3" />
          <line x1="40" y1="44" x2="44" y2="48" stroke={BLACK} strokeWidth="3" />
          <line x1="60" y1="44" x2="56" y2="48" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'low-flying-aircraft':
      return (
        <WarningFrame>
          {/* Aeroplane silhouette diving */}
          <path d="M26 70 L46 50 L52 52 L70 42 L72 46 L54 58 L58 68 L50 72 L48 62 L32 76 Z" fill={BLACK} />
        </WarningFrame>
      );
    case 'school-crossing-patrol':
      return (
        <WarningFrame>
          {/* Lollipop-warden figure with paddle */}
          <circle cx="50" cy="42" r="5" fill={BLACK} />
          <path d="M50 47 L50 64 M50 53 L42 60 M50 53 L58 60 M50 64 L44 80 M50 64 L56 80" stroke={BLACK} strokeWidth="3" fill="none" />
          {/* Lollipop paddle */}
          <circle cx="66" cy="44" r="8" fill={RED} stroke={WHITE} strokeWidth="2" />
          <text x="66" y="48" textAnchor="middle" fontSize="7" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">STOP</text>
          <line x1="66" y1="52" x2="66" y2="66" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'elderly-people':
      return (
        <WarningFrame>
          {/* Two figures with cane */}
          <circle cx="42" cy="43" r="5" fill={BLACK} />
          <path d="M42 48 L42 62 M42 54 L34 62 M42 54 L50 60 M42 62 L38 78 M42 62 L46 78" stroke={BLACK} strokeWidth="3" fill="none" />
          <line x1="34" y1="62" x2="30" y2="78" stroke={BLACK} strokeWidth="3" />
          <circle cx="60" cy="43" r="5" fill={BLACK} />
          <path d="M60 48 L60 62 M60 54 L52 62 M60 54 L68 60 M60 62 L56 78 M60 62 L64 78" stroke={BLACK} strokeWidth="3" fill="none" />
          <line x1="68" y1="60" x2="72" y2="78" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'disabled-people':
      return (
        <WarningFrame>
          {/* Wheelchair user */}
          <circle cx="50" cy="42" r="5" fill={BLACK} />
          <path d="M50 47 L50 58 L58 58 L62 70 M50 58 L44 66" stroke={BLACK} strokeWidth="3" fill="none" />
          <circle cx="52" cy="76" r="7" fill="none" stroke={BLACK} strokeWidth="3" />
        </WarningFrame>
      );
    case 'countdown-300':
      return (
        <WarningFrame>
          {/* Three diagonal stripes — used at 300 yards */}
          <line x1="34" y1="80" x2="66" y2="40" stroke={BLACK} strokeWidth="7" />
          <line x1="44" y1="80" x2="76" y2="40" stroke={BLACK} strokeWidth="7" />
          <line x1="24" y1="80" x2="56" y2="40" stroke={BLACK} strokeWidth="7" />
        </WarningFrame>
      );
    case 'level-crossing-ahead':
      return (
        <WarningFrame>
          {/* Red X count-down marker */}
          <line x1="32" y1="40" x2="68" y2="80" stroke={RED} strokeWidth="9" />
          <line x1="68" y1="40" x2="32" y2="80" stroke={RED} strokeWidth="9" />
        </WarningFrame>
      );

    // --- Batch 3: roadworks ---
    case 'lane-closure':
      return (
        <WarningFrame>
          {/* Arrow diverting left past cones */}
          <path d="M60 44 L60 60 L44 60 L44 50 L30 62 L44 74 L44 68 L66 68 L66 40 Z" fill={BLACK} />
          <polygon points="50,46 54,56 62,56 56,62 58,72 50,66 42,72 44,62 38,56 46,56" fill={RED} />
        </WarningFrame>
      );
    case 'end-roadworks':
      return (
        <>
          <path d="M50 5 L97 90 L3 90 Z" fill={RED} stroke={RED} strokeWidth="4" strokeLinejoin="round" />
          <path d="M50 22 L84 83 L16 83 Z" fill={WHITE} />
          {/* Worker with line through */}
          <circle cx="44" cy="42" r="4" fill={BLACK} />
          <path d="M44 46 L44 60 M44 50 L50 55 M44 60 L40 72 M44 60 L48 72" stroke={BLACK} strokeWidth="3" fill="none" />
          <line x1="26" y1="65" x2="74" y2="35" stroke={RED} strokeWidth="6" />
        </>
      );

    // --- Batch 3: information & direction ---
    case 'cycle-lane':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={WHITE} stroke="#d4351c" strokeWidth="4" strokeDasharray="10 5" />
          {bicycle(BLACK)}
        </>
      );
    case 'shared-path':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={BLUE} />
          {pedestrian(WHITE, 34, 24)}
          {bicycle(WHITE)}
          <line x1="50" y1="10" x2="50" y2="90" stroke={WHITE} strokeWidth="2" strokeDasharray="4 4" />
        </>
      );
    case 'zone-30':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill={WHITE} stroke={RED} strokeWidth="8" />
          <text x="50" y="62" textAnchor="middle" fontSize="36" fontWeight="800" fill={BLACK} fontFamily="system-ui, sans-serif">
            20
          </text>
          {/* Zone text arcs simulated with simple text */}
          <text x="50" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            ZONE
          </text>
          <text x="50" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            ZONE
          </text>
        </>
      );
    case 'motorway-junction':
      return (
        <>
          <rect x="8" y="20" width="84" height="60" rx="6" fill={BLUE} />
          <text x="50" y="58" textAnchor="middle" fontSize="30" fontWeight="800" fill={WHITE} fontFamily="system-ui, sans-serif">
            J14
          </text>
          <rect x="8" y="20" width="84" height="18" rx="0" fill="none" stroke={WHITE} strokeWidth="2" />
        </>
      );
    case 'primary-destination':
      return (
        <>
          <rect x="6" y="24" width="88" height="52" rx="6" fill="#006435" />
          <text x="50" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill={WHITE} fontFamily="system-ui, sans-serif">
            Birmingham
          </text>
          <text x="50" y="62" textAnchor="middle" fontSize="13" fill={WHITE} fontFamily="system-ui, sans-serif">
            A45
          </text>
          <path d="M68 68 L80 50 L68 32" fill="none" stroke={WHITE} strokeWidth="5" />
        </>
      );
    case 'non-primary-destination':
      return (
        <>
          <rect x="6" y="24" width="88" height="52" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
          <text x="50" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            Highfield
          </text>
          <text x="50" y="62" textAnchor="middle" fontSize="13" fill={BLACK} fontFamily="system-ui, sans-serif">
            B4030
          </text>
          <path d="M68 68 L80 50 L68 32" fill="none" stroke={BLACK} strokeWidth="4" />
        </>
      );
    case 'distance-to-junction':
      return (
        <>
          <rect x="6" y="28" width="88" height="44" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
          <text x="50" y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            1 MILE
          </text>
          <text x="50" y="66" textAnchor="middle" fontSize="13" fill={BLACK} fontFamily="system-ui, sans-serif">
            Weston
          </text>
        </>
      );
    case 'pedestrian-zone':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={BLUE} />
          {pedestrian(WHITE, 50, 22)}
          <text x="50" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill={WHITE} fontFamily="system-ui, sans-serif">
            ZONE
          </text>
        </>
      );
    case 'bus-stop':
      return (
        <>
          <rect x="6" y="6" width="88" height="88" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
          <text x="50" y="44" textAnchor="middle" fontSize="14" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            BUS
          </text>
          <text x="50" y="60" textAnchor="middle" fontSize="14" fontWeight="700" fill={BLACK} fontFamily="system-ui, sans-serif">
            STOP
          </text>
          <line x1="20" y1="74" x2="80" y2="74" stroke={RED} strokeWidth="4" />
          <line x1="20" y1="80" x2="80" y2="80" stroke={RED} strokeWidth="4" />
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
