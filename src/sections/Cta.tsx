import { useRef } from 'react'
import { gsap, useGSAP, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { Check } from '../components/icons'

/** Headline words; `a` marks the orange italic accent. */
const LINES: { w: string; a?: boolean }[][] = [
  [{ w: 'Stop' }, { w: 'managing' }, { w: 'supplements.' }],
  [{ w: 'Start' }, { w: 'feeling', a: true }, { w: 'like', a: true }, { w: 'yourself', a: true }, { w: '—' }],
  [{ w: 'one' }, { w: 'capsule' }, { w: 'at' }, { w: 'a' }, { w: 'time.' }],
]

const FLOATERS = [
  { cls: 'left-[8%] top-[22%] w-[clamp(56px,7.5vw,110px)]', r: -4, speed: -120 },
  { cls: 'right-[7%] top-[52%] w-[clamp(64px,8.5vw,124px)]', r: 62, speed: -200 },
  { cls: 'left-[15%] top-[76%] w-[clamp(40px,5vw,72px)]', r: 24, speed: -60 },
]

export default function Cta() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        // Words fill in as the headline scrolls through the viewport.
        gsap.fromTo(
          q('[data-x="word"]'),
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: { trigger: q('[data-x="title"]')[0], start: 'top 80%', end: 'bottom 35%', scrub: true },
          },
        )
        q('[data-x="float"]').forEach((el, i) => {
          gsap.to(el, {
            y: FLOATERS[i].speed,
            rotation: FLOATERS[i].r + 25,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
        gsap.from(q('[data-x="after"] > *'), {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('[data-x="after"]')[0], start: 'top 90%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative z-10 overflow-hidden rounded-b-[36px] bg-cream py-[clamp(110px,12vw,190px)]">
      {FLOATERS.map((f, i) => (
        <img
          key={i}
          data-x="float"
          src="/images/capsule.png"
          alt=""
          aria-hidden
          className={`drop-soft pointer-events-none absolute ${f.cls}`}
          style={{ transform: `rotate(${f.r}deg)` }}
        />
      ))}

      <div className="container-x relative text-center">
        <p className="eyebrow text-ink/70">Your new morning</p>
        <h2 data-x="title" className="h-section mx-auto mt-6 max-w-[1000px] text-[clamp(38px,4.6vw,72px)] leading-[1.06] text-forest">
          {LINES.map((line, li) => (
            <span key={li} className="block">
              {line.map((t, wi) => (
                <span key={wi}>
                  <span data-x="word" className={t.a ? 'accent' : undefined}>
                    {t.w}
                  </span>
                  {wi < line.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div data-x="after">
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => scrollToTarget('#shop')} className="btn btn-brand h-[56px] px-8 text-[16px]">
              Get Nuva — $39/mo
            </button>
            <button
              onClick={() => scrollToTarget('#faq')}
              className="btn h-[56px] border border-ink/20 px-7 text-[15px] text-ink hover:border-ink/40 hover:bg-white/50"
            >
              Read the FAQ
            </button>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-ink/65">
            {['Free shipping over $35', '30-day money-back', 'Cancel anytime'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check size={12} className="text-brand" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
