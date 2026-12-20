import { useRef, useState, type FormEvent } from 'react'
import { gsap, useGSAP, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { ArrowUp, PayBadges, Sun } from '../components/icons'

const COLUMNS = [
  { title: 'Shop', links: ['Daily Complete', 'Subscribe & save', 'Refills', 'Gift a month'] },
  { title: 'Learn', links: ['Story', 'Formula', 'Ritual', 'Journal'] },
  { title: 'Help', links: ['FAQ', 'Money-back guarantee', 'Cancel a subscription', 'Contact'] },
]
const FINE_PRINT = ['Privacy Policy', 'Terms & Conditions', 'Shipping & Returns', 'Contact us']

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  const [joined, setJoined] = useState(false)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        gsap.from(q('[data-ft="letter"]'), {
          yPercent: 100,
          stagger: 0.07,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('[data-ft="mark"]')[0], start: 'top 92%' },
        })
        gsap.from(q('[data-ft="sun"]'), {
          scale: 0,
          rotation: -180,
          duration: 1.4,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: q('[data-ft="mark"]')[0], start: 'top 85%' },
        })
      })
    },
    { scope: root },
  )

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setJoined(true)
  }

  return (
    <footer ref={root} data-nav="dark" className="grain relative -mt-10 overflow-hidden bg-forest pt-[calc(40px+clamp(56px,6vw,90px))] text-cream">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="font-display text-[20px] font-semibold tracking-[-0.02em]">Get 15% off your first order</p>
            {joined ? (
              <p className="mt-4 text-[15px] text-butter">You’re in. Check your inbox for your code.</p>
            ) : (
              <form onSubmit={submit} className="mt-4 flex max-w-[420px] items-center rounded-full border border-white/15 bg-white/5 p-1.5 pl-5">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-cream outline-none placeholder:text-cream/40"
                />
                <button className="btn btn-brand h-10 px-6 text-[14px]">Join</button>
              </form>
            )}
            <p className="mt-3 text-[12px] text-cream/45">No spam. Unsubscribe anytime.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="eyebrow text-[11px] text-butter">{c.title}</p>
                <ul className="mt-4 space-y-3 text-[14px] text-cream/80">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-cream">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-end">
          <div>
            <p className="eyebrow text-[11px] text-cream/50">We accept</p>
            <PayBadges dark className="mt-3" />
          </div>
          <div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="eyebrow text-[11px] text-cream/50">The fine print</p>
            <ul className="flex flex-wrap gap-2">
              {FINE_PRINT.map((f) => (
                <li key={f}>
                  <a
                    href="#top"
                    onClick={(e) => e.preventDefault()}
                    className="inline-block rounded-full border border-white/15 px-3.5 py-2 text-[13px] text-cream/85 transition-colors hover:border-white/40"
                  >
                    {f}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div data-ft="mark" className="relative mt-14 flex items-end">
          <p
            aria-label="nuva"
            className="flex overflow-hidden font-display text-[clamp(120px,27.5vw,420px)] leading-[0.78] font-extrabold tracking-[-0.075em] text-cream"
          >
            {'nuva'.split('').map((l, i) => (
              <span key={i} data-ft="letter" className="inline-block pb-[0.02em]">
                {l}
              </span>
            ))}
          </p>
          <span data-ft="sun" className="mb-[1.5vw] ml-[0.6vw] inline-block text-brand">
            <Sun className="animate-spin-slow h-[clamp(48px,11vw,170px)] w-[clamp(48px,11vw,170px)]" size={0} />
          </span>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[12.5px] text-cream/55 sm:flex-row">
          <p>© 2026 Nuva. All rights reserved.</p>
          <p className="font-serif text-[15px] text-cream/70 italic">Made for slow mornings · one capsule at a time.</p>
          <button
            onClick={() => scrollToTarget(0)}
            className="btn h-9 gap-1.5 border border-white/20 px-4 text-[13px] text-cream hover:border-white/40"
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
