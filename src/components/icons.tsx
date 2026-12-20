import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

const base = (size = 16): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
})

/** Brand sun: filled disc with 8 rounded rays. */
export function Sun({ size = 16, ...p }: P) {
  return (
    <svg {...base(size)} strokeWidth={2.4} {...p}>
      <circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none" />
      <path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M19.2 4.8l-1.8 1.8M6.6 17.4l-1.8 1.8" />
    </svg>
  )
}

/** Thin outline sun used as a small decorative mark. */
export function SunOutline({ size = 16, ...p }: P) {
  return (
    <svg {...base(size)} strokeWidth={1.5} {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" />
    </svg>
  )
}

/** Many-rayed starburst used as the marquee separator. */
export function Burst({ size = 40, ...p }: P) {
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2
    return `M${12 + Math.cos(a) * 2.5} ${12 + Math.sin(a) * 2.5}L${12 + Math.cos(a) * 11} ${12 + Math.sin(a) * 11}`
  }).join('')
  return (
    <svg {...base(size)} strokeWidth={2} {...p}>
      <path d={rays} />
    </svg>
  )
}

export const ArrowRight = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const ArrowUp = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
)
export const ChevronDown = ({ size = 12, ...p }: P) => (
  <svg {...base(size)} strokeWidth={2.2} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)
export const Bag = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 8h12l-1 12H7L6 8z" />
    <path d="M9 8V6.5a3 3 0 016 0V8" />
  </svg>
)
export const Check = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} strokeWidth={2.4} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const Cross = ({ size = 12, ...p }: P) => (
  <svg {...base(size)} strokeWidth={2.2} {...p}>
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
)
export const Plus = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const Minus = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 12h14" />
  </svg>
)
export const Bolt = ({ size = 14, ...p }: P) => (
  <svg {...base(size)} {...p} fill="currentColor" stroke="none">
    <path d="M13.5 2L5 13.5h6L10 22l9-12h-6.2L13.5 2z" />
  </svg>
)
export const Lock = ({ size = 12, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 018 0v3" />
  </svg>
)
export const Truck = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M2 6h11v10H2zM13 9h4.5L21 12.5V16h-8" />
    <circle cx="6" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
)
export const Shield = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 3l7.5 3v6c0 4.5-3.2 7.8-7.5 9-4.3-1.2-7.5-4.5-7.5-9V6L12 3z" />
    <path d="M8.8 12l2.3 2.3 4.3-4.5" />
  </svg>
)
export const Leaf = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 19c0-8 5.5-14 15-14 0 9.5-6 15-14 15" />
    <path d="M5 19l7-7" />
  </svg>
)
export const Sunrise = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M3 18h18M7 18a5 5 0 0110 0M12 6v3M5.6 10.6l1.6 1.2M18.4 10.6l-1.6 1.2M12 2.5L10 4.5M12 2.5l2 2" />
  </svg>
)
export const Calendar = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2.5" />
    <path d="M4 10h16M9 3v4M15 3v4M9.5 14.5l1.8 1.8 3.4-3.6" />
  </svg>
)
export const Refresh = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M20 11a8 8 0 00-14.6-4.5M4 4v4h4M4 13a8 8 0 0014.6 4.5M20 20v-4h-4" />
  </svg>
)
export const Quote = ({ size = 28, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden {...p}>
    <path d="M4 26V17.5C4 11 7.2 7 13 6l1 3.2c-3.2.9-4.8 3-5 6.3H13V26H4zm15 0V17.5C19 11 22.2 7 28 6l1 3.2c-3.2.9-4.8 3-5 6.3H28V26h-9z" />
  </svg>
)
export const Mouse = ({ size = 22, ...p }: P) => (
  <svg width={size * 0.7} height={size} viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden {...p}>
    <rect x="1" y="1" width="14" height="22" rx="7" />
    <path className="animate-[float-y_1.6s_ease-in-out_infinite]" d="M8 6v4" strokeLinecap="round" stroke="var(--color-brand)" strokeWidth={1.8} />
  </svg>
)

/** Small orange/cream pill used inside vitamin chips. */
export function PillIcon({ className = '' }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-[10px] w-[22px] overflow-hidden rounded-full shadow-[inset_0_-1px_1px_rgba(0,0,0,0.15)] ${className}`}>
      <span className="h-full w-1/2 bg-gradient-to-b from-[#f08a52] to-[#d9561c]" />
      <span className="h-full w-1/2 bg-gradient-to-b from-[#fbf0dc] to-[#ead6b4]" />
    </span>
  )
}

/** Payment badges drawn as small bordered tiles. */
export function PayBadges({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const tile = dark
    ? 'border-white/25 text-cream/90'
    : 'border-line bg-white/70 text-ink/80'
  const items = [
    <span key="visa" className="font-display text-[9px] font-extrabold italic tracking-tight">VISA</span>,
    <span key="mc" className="relative inline-flex h-2.5 w-4">
      <span className="absolute left-0 h-2.5 w-2.5 rounded-full border border-current" />
      <span className="absolute right-0 h-2.5 w-2.5 rounded-full border border-current" />
    </span>,
    <span key="amex" className="text-[8px] font-bold tracking-wider">AMEX</span>,
    <span key="pp" className="text-[8px] font-bold italic">PayPal</span>,
    <span key="ap" className="inline-flex items-center gap-[1px] text-[8px] font-semibold">
      <svg width="7" height="8" viewBox="0 0 14 16" fill="currentColor" aria-hidden>
        <path d="M11.6 8.5c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7C3.400 4 2 4.8 1.3 6.1c-1.5 2.6-.4 6.4 1 8.5.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.700-.7s1.600.7 2.700.7 1.8-1 2.5-2c.8-1.100 1.100-2.200 1.100-2.300 0 0-2.200-.8-2.300-3.300zM9.600 2.600c.6-.7 1-1.700.9-2.600-.8 0-1.800.6-2.400 1.300-.5.600-1 1.600-.9 2.500.9.1 1.800-.5 2.400-1.200z" />
      </svg>
      Pay
    </span>,
    <span key="gp" className="text-[8px] font-semibold">GPay</span>,
    <span key="shop" className="text-[8px] font-bold">shop</span>,
  ]
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {items.map((it, i) => (
        <span key={i} className={`inline-flex h-[22px] min-w-[32px] items-center justify-center rounded-[5px] border px-1.5 ${tile}`}>
          {it}
        </span>
      ))}
    </div>
  )
}
