function HamsterBase({ size, children, id = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="54" r="32" fill="#FBBF24"/>
      <ellipse cx="50" cy="62" rx="20" ry="16" fill="#FDE68A"/>
      <ellipse cx="30" cy="30" rx="12" ry="14" fill="#FBBF24"/>
      <ellipse cx="30" cy="30" rx="8" ry="10" fill="#FDBA74"/>
      <ellipse cx="70" cy="30" rx="12" ry="14" fill="#FBBF24"/>
      <ellipse cx="70" cy="30" rx="8" ry="10" fill="#FDBA74"/>
      <circle cx="32" cy="56" r="8" fill="#FDBA74" opacity="0.6"/>
      <circle cx="68" cy="56" r="8" fill="#FDBA74" opacity="0.6"/>
      <line x1="20" y1="52" x2="34" y2="54" stroke="#D97706" strokeWidth="1" opacity="0.4"/>
      <line x1="20" y1="56" x2="34" y2="56" stroke="#D97706" strokeWidth="1" opacity="0.4"/>
      <line x1="80" y1="52" x2="66" y2="54" stroke="#D97706" strokeWidth="1" opacity="0.4"/>
      <line x1="80" y1="56" x2="66" y2="56" stroke="#D97706" strokeWidth="1" opacity="0.4"/>
      {children}
      <ellipse cx="38" cy="82" rx="6" ry="4" fill="#FBBF24"/>
      <ellipse cx="62" cy="82" rx="6" ry="4" fill="#FBBF24"/>
    </svg>
  )
}

function Eyes() {
  return <>
    <circle cx="40" cy="48" r="4" fill="#1E293B"/>
    <circle cx="60" cy="48" r="4" fill="#1E293B"/>
    <circle cx="41.5" cy="46.5" r="1.5" fill="white"/>
    <circle cx="61.5" cy="46.5" r="1.5" fill="white"/>
  </>
}

function Nose() {
  return <ellipse cx="50" cy="54" rx="2.5" ry="2" fill="#92400E"/>
}

export function HamsterHappy({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M45 58 Q50 63 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </HamsterBase>
}

export function HamsterSleep({ size = 48 }) {
  return <HamsterBase size={size}>
    <path d="M36 48 Q40 51 44 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M56 48 Q60 51 64 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <Nose />
    <path d="M45 58 Q50 61 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <text x="72" y="30" fill="#F97316" fontSize="12" fontWeight="bold" opacity="0.6">z</text>
    <text x="78" y="22" fill="#F97316" fontSize="10" fontWeight="bold" opacity="0.4">z</text>
  </HamsterBase>
}

export function HamsterCelebrate({ size = 48 }) {
  return <HamsterBase size={size}>
    <text x="36" y="52" fontSize="10" fill="#1E293B">&#9733;</text>
    <text x="56" y="52" fontSize="10" fill="#1E293B">&#9733;</text>
    <Nose />
    <path d="M42 57 Q50 66 58 57" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <text x="15" y="25" fontSize="10" fill="#F97316">&#10022;</text>
    <text x="80" y="20" fontSize="8" fill="#FB923C">&#10022;</text>
    <text x="75" y="85" fontSize="9" fill="#FDBA74">&#10022;</text>
    <ellipse cx="24" cy="70" rx="6" ry="4" fill="#FBBF24" transform="rotate(-30 24 70)"/>
    <ellipse cx="76" cy="70" rx="6" ry="4" fill="#FBBF24" transform="rotate(30 76 70)"/>
  </HamsterBase>
}

export function HamsterStudy({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M46 58 Q50 61 54 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <circle cx="40" cy="48" r="7" stroke="#64748B" strokeWidth="1.5" fill="none"/>
    <circle cx="60" cy="48" r="7" stroke="#64748B" strokeWidth="1.5" fill="none"/>
    <line x1="47" y1="48" x2="53" y2="48" stroke="#64748B" strokeWidth="1.5"/>
    <rect x="30" y="74" width="40" height="8" rx="1" fill="#F97316" opacity="0.8"/>
    <line x1="50" y1="74" x2="50" y2="82" stroke="white" strokeWidth="0.5" opacity="0.5"/>
  </HamsterBase>
}

export function HamsterRead({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M46 58 Q50 61 54 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M30 70 Q50 64 70 70 L70 82 Q50 76 30 82 Z" fill="#F97316" opacity="0.85"/>
    <line x1="50" y1="67" x2="50" y2="79" stroke="white" strokeWidth="0.5" opacity="0.5"/>
    <line x1="36" y1="73" x2="48" y2="71" stroke="white" strokeWidth="0.4" opacity="0.4"/>
    <line x1="52" y1="71" x2="64" y2="73" stroke="white" strokeWidth="0.4" opacity="0.4"/>
  </HamsterBase>
}

export function HamsterPray({ size = 48 }) {
  return <HamsterBase size={size}>
    <path d="M36 48 Q40 51 44 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M56 48 Q60 51 64 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <Nose />
    <path d="M46 58 Q50 61 54 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="42" cy="78" rx="5" ry="3.5" fill="#FBBF24" transform="rotate(20 42 78)"/>
    <ellipse cx="58" cy="78" rx="5" ry="3.5" fill="#FBBF24" transform="rotate(-20 58 78)"/>
    <text x="43" y="30" fill="#F97316" fontSize="8" opacity="0.5">&#10022;</text>
    <text x="53" y="26" fill="#FDBA74" fontSize="6" opacity="0.4">&#10022;</text>
  </HamsterBase>
}

export function HamsterMoney({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M45 58 Q50 63 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <circle cx="78" cy="38" r="10" fill="#F97316" opacity="0.9"/>
    <text x="74.5" y="42" fontSize="11" fill="white" fontWeight="bold">Rp</text>
  </HamsterBase>
}

export function HamsterExercise({ size = 48 }) {
  return <HamsterBase size={size}>
    <circle cx="40" cy="48" r="3.5" fill="#1E293B"/>
    <circle cx="60" cy="48" r="3.5" fill="#1E293B"/>
    <circle cx="41" cy="47" r="1.2" fill="white"/>
    <circle cx="61" cy="47" r="1.2" fill="white"/>
    <Nose />
    <path d="M46 58 L54 58" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M25 40 Q50 32 75 40" stroke="#F97316" strokeWidth="3" fill="none"/>
    <ellipse cx="76" cy="48" rx="2" ry="3" fill="#60A5FA" opacity="0.6"/>
  </HamsterBase>
}

export function HamsterWalk({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M45 58 Q50 63 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="35" cy="84" rx="6" ry="4" fill="#FBBF24" transform="rotate(-10 35 84)"/>
    <ellipse cx="65" cy="80" rx="6" ry="4" fill="#FBBF24" transform="rotate(5 65 80)"/>
    <text x="14" y="70" fill="#22C55E" fontSize="9" opacity="0.5">&#9834;</text>
    <text x="78" y="64" fill="#F97316" fontSize="8" opacity="0.5">&#9834;</text>
  </HamsterBase>
}

export function HamsterEat({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <ellipse cx="50" cy="60" rx="5" ry="3" fill="#92400E" opacity="0.6"/>
    <circle cx="32" cy="56" r="10" fill="#FDBA74" opacity="0.5"/>
    <circle cx="68" cy="56" r="10" fill="#FDBA74" opacity="0.5"/>
    <circle cx="78" cy="42" r="6" fill="#F97316" opacity="0.7"/>
    <circle cx="78" cy="42" r="3" fill="#FDE68A"/>
  </HamsterBase>
}

export function HamsterShower({ size = 48 }) {
  return <HamsterBase size={size}>
    <path d="M36 48 Q40 51 44 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M56 48 Q60 51 64 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <Nose />
    <path d="M45 58 Q50 63 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="72" cy="22" rx="3" ry="2" fill="#94A3B8"/>
    <line x1="66" y1="28" x2="68" y2="36" stroke="#60A5FA" strokeWidth="1" opacity="0.5"/>
    <line x1="72" y1="26" x2="72" y2="36" stroke="#60A5FA" strokeWidth="1" opacity="0.5"/>
    <line x1="78" y1="28" x2="76" y2="36" stroke="#60A5FA" strokeWidth="1" opacity="0.5"/>
  </HamsterBase>
}

export function HamsterEnglish({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M45 58 Q50 62 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <rect x="64" y="24" width="22" height="14" rx="3" fill="#F97316" opacity="0.85"/>
    <text x="67" y="34" fontSize="8" fill="white" fontWeight="bold">Hi!</text>
  </HamsterBase>
}

export function HamsterSad({ size = 48 }) {
  return <HamsterBase size={size}>
    <Eyes /><Nose />
    <path d="M44 61 Q50 56 56 61" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="36" cy="55" rx="1.5" ry="2.5" fill="#60A5FA" opacity="0.6"/>
  </HamsterBase>
}

export function HamsterCommunity({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 100" fill="none">
      <g transform="translate(0,10) scale(0.7)">
        <circle cx="50" cy="54" r="28" fill="#FBBF24"/>
        <ellipse cx="50" cy="60" rx="16" ry="12" fill="#FDE68A"/>
        <ellipse cx="34" cy="34" rx="9" ry="11" fill="#FBBF24"/>
        <ellipse cx="34" cy="34" rx="6" ry="7" fill="#FDBA74"/>
        <ellipse cx="66" cy="34" rx="9" ry="11" fill="#FBBF24"/>
        <ellipse cx="66" cy="34" rx="6" ry="7" fill="#FDBA74"/>
        <circle cx="42" cy="50" r="3" fill="#1E293B"/>
        <circle cx="58" cy="50" r="3" fill="#1E293B"/>
        <circle cx="43" cy="49" r="1" fill="white"/>
        <circle cx="59" cy="49" r="1" fill="white"/>
        <ellipse cx="50" cy="55" rx="2" ry="1.5" fill="#92400E"/>
        <path d="M46 58 Q50 62 54 58" stroke="#92400E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      </g>
      <g transform="translate(45,10) scale(0.7)">
        <circle cx="50" cy="54" r="28" fill="#FCD34D"/>
        <ellipse cx="50" cy="60" rx="16" ry="12" fill="#FEF3C7"/>
        <ellipse cx="34" cy="34" rx="9" ry="11" fill="#FCD34D"/>
        <ellipse cx="34" cy="34" rx="6" ry="7" fill="#FDE68A"/>
        <ellipse cx="66" cy="34" rx="9" ry="11" fill="#FCD34D"/>
        <ellipse cx="66" cy="34" rx="6" ry="7" fill="#FDE68A"/>
        <circle cx="42" cy="50" r="3" fill="#1E293B"/>
        <circle cx="58" cy="50" r="3" fill="#1E293B"/>
        <circle cx="43" cy="49" r="1" fill="white"/>
        <circle cx="59" cy="49" r="1" fill="white"/>
        <ellipse cx="50" cy="55" rx="2" ry="1.5" fill="#92400E"/>
        <path d="M46 58 Q50 62 54 58" stroke="#92400E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  )
}

export function HamsterSelfCare({ size = 48 }) {
  return <HamsterBase size={size}>
    <path d="M36 48 Q40 51 44 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M56 48 Q60 51 64 48" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <Nose />
    <path d="M45 58 Q50 63 55 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <circle cx="32" cy="56" r="10" fill="#FECDD3" opacity="0.5"/>
    <circle cx="68" cy="56" r="10" fill="#FECDD3" opacity="0.5"/>
    <path d="M46 20 L50 14 L54 20 Z" fill="#F97316" opacity="0.4"/>
    <path d="M42 22 L44 16" stroke="#F97316" strokeWidth="1" opacity="0.3"/>
    <path d="M58 22 L56 16" stroke="#F97316" strokeWidth="1" opacity="0.3"/>
  </HamsterBase>
}

export function HamsterIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="54" r="32" fill="#FBBF24"/>
      <ellipse cx="50" cy="62" rx="18" ry="14" fill="#FDE68A"/>
      <ellipse cx="30" cy="30" rx="10" ry="12" fill="#FBBF24"/>
      <ellipse cx="30" cy="30" rx="6" ry="8" fill="#FDBA74"/>
      <ellipse cx="70" cy="30" rx="10" ry="12" fill="#FBBF24"/>
      <ellipse cx="70" cy="30" rx="6" ry="8" fill="#FDBA74"/>
      <circle cx="40" cy="48" r="4" fill="#1E293B"/>
      <circle cx="60" cy="48" r="4" fill="#1E293B"/>
      <circle cx="41.5" cy="46.5" r="1.5" fill="white"/>
      <circle cx="61.5" cy="46.5" r="1.5" fill="white"/>
      <ellipse cx="50" cy="54" rx="2" ry="1.5" fill="#92400E"/>
      <path d="M46 58 Q50 62 54 58" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

export function HamsterWithMessage({ hamster: Hamster, message, size = 64 }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <Hamster size={size} />
        {message && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium"
            style={{ background: 'var(--accent)', color: 'white', boxShadow: '0 2px 8px rgba(249,115,22,0.3)' }}>
            {message}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
              style={{ borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '5px solid var(--accent)' }} />
          </div>
        )}
      </div>
    </div>
  )
}
