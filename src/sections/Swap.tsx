import { useRef } from 'react'
import { gsap, useGSAP, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { Check, Cross } from '../components/icons'

const ROWS = [
  { label: 'Cost per month', shelf: '$80+', nuva: '$39' },
  { label: 'Bottles to reorder', shelf: '9', nuva: '1' },
  { label: 'Fillers & binders', shelf: 'Often', nuva: 'None' },
  { label: 'Vegan', shelf: 'Rarely', nuva: 'Always' },
]

export default function Swap() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        gsap.from(q('[data-w="head"] > *'), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('[data-w="head"]')[0], start: 'top 80%' },
        })
        gsap
          .timeline({ scrollTrigger: { trigger: q('[data-w="cards"]')[0], start: 'top 75%' }, defaults: { ease: 'expo.out', duration: 1.1 } })
          .from(q('[data-w="shelf"]'), { x: -90, rotation: -4, autoAlpha: 0 }, 0)
          .from(q('[data-w="nuva"]'), { x: 90, rotation: 4, autoAlpha: 0 }, 0.08)
          .from(q('[data-w="vs"]'), { scale: 0, rotation: -90, duration: 0.8, ease: 'back.out(2)' }, 0.4)
          .from(q('[data-w="bottle"]'), { y: 60, autoAlpha: 0, duration: 1 }, 0.35)
          .from(q('[data-w="strike"]'), { scaleX: 0, duration: 0.6, ease: 'power3.inOut' }, 0.7)
          .from(q('[data-w="row"]'), { y: 16, autoAlpha: 0, stagger: 0.06, duration: 0.6 }, 0.6)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-cream py-[clamp(80px,9vw,140px)]">
      <div className="container-x">
        <div data-w="head" className="text-center">
          <p className="eyebrow text-ink/70">The Swap</p>
          <h2 className="h-section mt-4 text-[clamp(38px,4.4vw,68px)] text-ink">
            One capsule vs. <span className="accent">the shelf.</span>
          </h2>
          <p className="mt-4 text-[16px] text-ink/70">Nine bottles of guesswork, or one capsule that covers it.</p>
        </div>

        <div data-w="cards" className="relative mx-auto mt-16 grid max-w-[940px] items-start gap-8 md:mt-24 md:grid-cols-2 md:gap-12">
          {/* The shelf */}
          <div data-w="shelf" className="rounded-[26px] border border-[#ddd0b5] bg-[#ebe1cb] px-7 pt-8 pb-5 md:mt-8">
            <img src="/images/shelf.png" alt="Nine separate supplement bottles on a shelf" className="mx-auto w-full max-w-[380px]" />
            <p className="eyebrow mt-4 text-[11px] text-ink/60">Separate bottles</p>
            <p className="mt-2 flex items-end gap-3">
              <span className="relative font-display text-[64px] leading-[0.9] font-extrabold tracking-[-0.05em] text-ink">
                6–9
                <span
                  data-w="strike"
                  className="absolute top-[52%] left-[-6%] h-[5px] w-[112%] origin-left -rotate-[8deg] rounded-full bg-brand"
                />
              </span>
              <span className="pb-1 text-[16px] text-ink/70">pills a day</span>
            </p>
            <ul className="mt-6">
              {ROWS.map((r) => (
                <li key={r.label} data-w="row" className="flex items-center justify-between border-t border-ink/10 py-[15px] text-[14px]">
                  <span className="text-ink/70">{r.label}</span>
                  <span className="flex items-center gap-3 font-medium text-ink/80">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-ink/8 text-ink/50">
                      <Cross size={9} />
                    </span>
                    {r.shelf}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* VS */}
          <span
            data-w="vs"
            className="absolute top-[52%] left-1/2 z-10 hidden h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-paper font-serif text-[22px] text-brand italic shadow-[0_18px_36px_-14px_rgba(80,55,20,0.45)] md:grid"
          >
            vs
          </span>

          {/* Nuva */}
          <div
            data-w="nuva"
            className="grain relative rounded-[26px] bg-forest px-7 pt-6 pb-7 text-cream shadow-[0_50px_80px_-40px_rgba(20,40,30,0.8)]"
          >
            <span className="absolute top-5 right-5 rounded-full bg-butter px-3 py-1.5 text-[12px] font-semibold text-forest">
              5–8 fewer pills a day
            </span>
            <div className="relative mx-auto h-[170px] w-[150px]">
              <div className="absolute inset-x-0 top-[30%] h-24 rounded-full bg-brand/25 blur-3xl" />
              <img data-w="bottle" src="/images/bottle.png" alt="Nuva bottle" className="relative mx-auto h-full w-auto drop-shadow-[0_20px_24px_rgba(0,0,0,0.45)]" />
            </div>
            <p className="eyebrow mt-5 text-[11px] text-butter">Nuva Daily Complete</p>
            <p className="mt-2 flex items-end gap-3">
              <span className="font-display text-[64px] leading-[0.9] font-extrabold tracking-[-0.05em]">1</span>
              <span className="pb-1 text-[16px] text-cream/80">capsule a day</span>
            </p>
            <ul className="mt-6">
              {ROWS.map((r) => (
                <li key={r.label} data-w="row" className="flex items-center justify-between border-t border-white/10 py-[15px] text-[14px]">
                  <span className="text-cream/70">{r.label}</span>
                  <span className="flex items-center gap-3 text-[16px] font-semibold">
                    <span className="grid h-[20px] w-[20px] place-items-center rounded-full bg-brand text-white">
                      <Check size={11} />
                    </span>
                    {r.nuva}
                  </span>
                </li>
              ))}
            </ul>
            <button onClick={() => scrollToTarget('#shop')} className="btn btn-brand mt-5 h-[52px] w-full text-[15px]">
              Make the swap
            </button>
          </div>
        </div>
        <p className="mt-10 text-center text-[12px] text-ink/55">
          Shelf figures compare buying the same core nutrients as separate supplements.
        </p>
      </div>
    </section>
  )
}
