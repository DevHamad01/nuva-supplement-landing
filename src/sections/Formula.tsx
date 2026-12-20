import { useRef } from 'react'
import { gsap, useGSAP, DESKTOP_MOTION, ANY_MOTION } from '../lib/gsap'

/** 8 of the 23 nutrients, placed around the ring by angle (degrees, 0 = right, clockwise). */
const NUTRIENTS = [
  { name: 'Iodine', dose: '150 µg', a: -107 },
  { name: 'Vitamin C', dose: '80 mg', a: -62 },
  { name: 'Vitamin D3', dose: '25 µg', a: -17 },
  { name: 'Vitamin B12', dose: '10 µg', a: 28 },
  { name: 'Folate', dose: '400 µg', a: 73 },
  { name: 'Zinc', dose: '10 mg', a: 118 },
  { name: 'Magnesium', dose: '100 mg', a: 163 },
  { name: 'Vitamin K2', dose: '75 µg', a: -152 },
]

export default function Formula() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      const counter = { v: 0 }
      const num = q('[data-f="num"]')[0]
      const setNum = () => (num.textContent = String(Math.round(counter.v)))

      // Counter, ring and chips: the part that plays while the section is pinned.
      const build = (tl: gsap.core.Timeline) => {
        counter.v = 0
        setNum()
        return tl
          .from(q('[data-f="ring"]'), { strokeDashoffset: 1700, duration: 1.2, ease: 'power2.inOut' }, 0)
          .fromTo(counter, { v: 0 }, { v: 23, duration: 1.2, ease: 'power1.inOut', onUpdate: setNum }, 0.1)
          .from(q('[data-f="chip"]'), { scale: 0, autoAlpha: 0, duration: 0.45, stagger: 0.1, ease: 'back.out(2)' }, 0.25)
      }
      // Copy and bottle arrive as the section scrolls in, so it is never an empty green screen.
      const intro = (st: ScrollTrigger.Vars) =>
        gsap
          .timeline({ scrollTrigger: st })
          .from(q('[data-f="copy"] > *'), { y: 40, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, 0)
          .from(q('[data-f="bottle"]'), { scale: 0.7, autoAlpha: 0, y: 60, duration: 0.8, ease: 'power3.out' }, 0.05)

      // Desktop: reveal while scrolling in, then pin and scrub the build.
      mm.add(DESKTOP_MOTION, () => {
        intro({ trigger: root.current, start: 'top 85%', end: 'top 15%', scrub: 0.6 })
        build(
          gsap.timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: '+=100%', pin: true, scrub: 0.6 },
          }),
        ).to({}, { duration: 0.4 })
      })
      // Smaller screens: play once on enter.
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        intro({ trigger: root.current, start: 'top 65%' })
        build(gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%' } }))
      })
      // The ring keeps orbiting slowly; chips counter-rotate to stay upright.
      mm.add(ANY_MOTION, () => {
        gsap.to(q('[data-f="orbit"]'), { rotation: 360, duration: 140, repeat: -1, ease: 'none' })
        gsap.to(q('[data-f="upright"]'), { rotation: -360, duration: 140, repeat: -1, ease: 'none' })
      })
    },
    { scope: root },
  )

  return (
    <section id="formula" ref={root} data-nav="dark" className="grain relative overflow-hidden bg-forest text-cream">
      <div className="container-x grid min-h-screen items-center gap-14 py-28 lg:grid-cols-[0.9fr_1.1fr] lg:py-0">
        <div data-f="copy" className="relative z-10">
          <p className="eyebrow text-[12px] text-butter">The Formula</p>
          <h2 className="h-section mt-5 text-[clamp(40px,4.4vw,68px)]">
            <span data-f="num" className="inline-block min-w-[1.15em] tabular-nums">
              23
            </span>{' '}
            nutrients.
            <br />
            <span className="font-serif font-normal tracking-[-0.01em] text-butter italic">Zero</span> guesswork.
          </h2>
          <p className="mt-6 max-w-[400px] text-[16px] leading-[1.6] text-cream/70">
            Every nutrient in its most absorbable form, dosed to close the everyday gaps — not to flood you with megadoses.
          </p>
          <p className="mt-6 flex items-center gap-2 text-[12px] text-cream/50">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> 8 of the 23 shown · full panel on every label
          </p>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[600px]">
          <div data-f="orbit" className="absolute inset-[9%]">
            <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle
                data-f="ring"
                cx="250"
                cy="250"
                r="248"
                fill="none"
                stroke="rgba(239,233,217,0.16)"
                strokeWidth="1.2"
                strokeDasharray="1700"
                strokeDashoffset="0"
              />
            </svg>
            {NUTRIENTS.map((n) => (
              <div
                key={n.name}
                className="absolute top-1/2 left-1/2 h-0 w-0"
                style={{ transform: `rotate(${n.a}deg) translateX(min(41vw, 245px)) rotate(${-n.a}deg)` }}
              >
                <div data-f="upright">
                  <span
                    data-f="chip"
                    className="absolute top-0 left-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-cream py-2 pr-3.5 pl-3 text-[13px] font-semibold whitespace-nowrap text-ink shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {n.name}
                    <span className="text-[11px] font-medium text-brand">{n.dose}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,233,217,0.08),transparent_45%)]" />
          <img
            data-f="bottle"
            src="/images/bottle.png"
            alt="Nuva Daily Complete bottle"
            className="absolute top-1/2 left-1/2 w-[30%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>
    </section>
  )
}
