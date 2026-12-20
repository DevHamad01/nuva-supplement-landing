import { useRef, useState } from 'react'
import { gsap, useGSAP, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { Minus, Plus } from '../components/icons'

const FAQS = [
  {
    q: 'What’s actually in one capsule?',
    a: '23 essential vitamins and minerals — including D3, B12, methylfolate, zinc, magnesium, iodine and K2 — dosed to cover the daily reference intake for most adults.',
  },
  {
    q: 'When should I take it?',
    a: 'With breakfast. A little food helps your body absorb the fat-soluble vitamins, and the slow-release shell keeps it gentle on the stomach.',
  },
  {
    q: 'Is it vegan?',
    a: 'Yes. The capsule shell is plant-based cellulose and every nutrient comes from a vegan source, including D3 from lichen.',
  },
  {
    q: 'Can I cancel my subscription?',
    a: 'Anytime, in two clicks from your account. No calls, no forms and no fees. You can also skip or pause a month.',
  },
  {
    q: 'How do refills work?',
    a: 'After your first bottle we send a compostable refill pouch every 30 days. Tip it into the bottle you already have and compost the pouch.',
  },
  {
    q: 'What if it’s not for me?',
    a: 'Try it for 30 days. If it isn’t right, email us and we’ll refund your first order in full. You don’t need to send anything back.',
  },
  {
    q: 'Is Nuva right for me?',
    a: 'Nuva is made for healthy adults who want to cover everyday gaps. If you’re pregnant, take medication or have a medical condition, check with your doctor first.',
  },
]

export default function Faq() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        gsap.from(q('[data-q="copy"] > *'), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        })
        gsap.from(q('[data-q="item"]'), {
          y: 30,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: q('[data-q="list"]')[0], start: 'top 80%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      id="faq"
      ref={root}
      className="bg-[linear-gradient(180deg,#e6dcc3_0%,#ebe2cc_40%,#ebe2cc_100%)] py-[clamp(80px,8vw,130px)] shadow-[inset_0_30px_40px_-30px_rgba(120,90,40,0.18)]"
    >
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[18vh] lg:self-start">
          <div data-q="copy">
            <p className="eyebrow text-ink/70">FAQ</p>
            <h2 className="h-section mt-4 text-[clamp(40px,4.3vw,66px)] text-ink">
              Questions,
              <br />
              <span className="accent">answered.</span>
            </h2>
            <p className="mt-5 max-w-[320px] text-[16px] leading-[1.55] text-ink/70">
              The short version of everything people ask before their first bottle.
            </p>
            <div className="mt-8 flex max-w-[380px] items-center gap-3 rounded-[18px] border border-white/60 bg-paper/80 p-3 shadow-[0_20px_40px_-30px_rgba(80,55,20,0.5)]">
              <div className="grid h-[58px] w-[48px] shrink-0 place-items-center rounded-[10px] bg-sand">
                <img src="/images/bottle.png" alt="" className="h-[50px] w-auto" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-semibold text-ink">Still deciding?</p>
                <p className="text-[12.5px] leading-[1.35] text-ink/60">Try it for 30 days, money-back guaranteed.</p>
              </div>
              <button onClick={() => scrollToTarget('#shop')} className="btn btn-brand h-9 px-4 text-[13px]">
                Shop
              </button>
            </div>
          </div>
        </div>

        <div data-q="list" className="space-y-2.5">
          {FAQS.map((f, i) => {
            const on = open === i
            return (
              <div
                key={f.q}
                data-q="item"
                className={`rounded-[18px] border transition-[background-color,border-color,box-shadow] duration-500 ${
                  on ? 'border-white/70 bg-paper shadow-[0_24px_44px_-28px_rgba(80,55,20,0.55)]' : 'border-transparent bg-paper/45 hover:bg-paper/70'
                }`}
              >
                <button
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center gap-5 px-5 py-[18px] text-left md:px-6 md:py-5"
                >
                  <span className="w-5 text-[11px] font-medium text-brand tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 text-[16px] font-semibold tracking-[-0.01em] text-ink md:text-[17px]">{f.q}</span>
                  <span
                    className={`grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      on ? 'rotate-180 border-brand bg-brand text-white' : 'border-ink/20 text-brand'
                    }`}
                  >
                    {on ? <Minus size={12} /> : <Plus size={12} />}
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[560px] px-5 pb-6 pl-[64px] text-[14.5px] leading-[1.65] text-ink/70 md:px-6 md:pl-[69px]">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
