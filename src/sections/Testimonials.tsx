import { useRef } from 'react'
import { gsap, useGSAP, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { ArrowRight, Quote, Sun } from '../components/icons'

const THEMES = {
  sand: { card: 'bg-[#eadfc8] text-ink', quote: 'text-brand', tag: 'bg-brand/12 text-brand', meta: 'text-ink/55', line: 'border-ink/10', sun: 'text-brand' },
  forest: { card: 'bg-forest text-cream', quote: 'text-butter', tag: 'bg-white/10 text-cream/85', meta: 'text-cream/55', line: 'border-white/12', sun: 'text-butter' },
  butter: { card: 'bg-butter text-ink', quote: 'text-forest', tag: 'bg-forest/10 text-forest/80', meta: 'text-ink/55', line: 'border-ink/10', sun: 'text-forest' },
  brand: { card: 'bg-brand text-white', quote: 'text-cream', tag: 'bg-white/20 text-white', meta: 'text-white/70', line: 'border-white/20', sun: 'text-cream' },
} as const

const REVIEWS: { theme: keyof typeof THEMES; tag: string; quote: string; name: string; role: string; avatar: string }[] = [
  {
    theme: 'sand',
    tag: 'Replaced 7 bottles',
    quote: 'I used to line up seven bottles every morning and still forgot half of them. Now it’s one capsule with my coffee and I’m out the door.',
    name: 'Maya R.',
    role: 'Product designer · subscriber for 8 months',
    avatar: '/images/avatar-1.jpg',
  },
  {
    theme: 'forest',
    tag: 'Stuck with it',
    quote: 'Night shifts wrecked every routine I tried. This is the one habit that actually stuck: the bottle lives next to my keys.',
    name: 'Daniel O.',
    role: 'Night-shift worker · subscriber for a year',
    avatar: '/images/avatar-2.jpg',
  },
  {
    theme: 'butter',
    tag: 'Label reader',
    quote: 'I checked the label against my old shelf. Same essentials, far less clutter, and nothing on the list I can’t pronounce.',
    name: 'Mei L.',
    role: 'Pharmacist · subscriber for 5 months',
    avatar: '/images/avatar-3.jpg',
  },
  {
    theme: 'brand',
    tag: 'Refill fan',
    quote: 'The refill pouch turning up before I run out is my favourite part. I genuinely haven’t thought about vitamins in months.',
    name: 'Tom H.',
    role: 'Teacher · subscriber for 10 months',
    avatar: '/images/avatar-4.jpg',
  },
  {
    theme: 'sand',
    tag: 'Every single day',
    quote: 'Honestly, I bought it for the bottle. I stayed because it’s the first supplement I’ve taken every single day for a year.',
    name: 'Sofia M.',
    role: 'Architect · subscriber for a year',
    avatar: '/images/avatar-5.jpg',
  },
]

export default function Testimonials() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        gsap.from(q('[data-t="copy"] > *'), {
          y: 40,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        })
        // As the next card slides over, the one beneath shrinks back into the stack.
        const cards = q('[data-t="card"]')
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          gsap.fromTo(
            card,
            { scale: 1, filter: 'brightness(1)' },
            {
              scale: 0.92,
              filter: 'brightness(0.94)',
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 22%', scrub: true },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-cream pt-[clamp(60px,8vw,120px)] pb-[clamp(60px,6vw,100px)]">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-[22vh] lg:self-start">
          <div data-t="copy">
            <p className="eyebrow text-ink/70">Real mornings</p>
            <h2 className="h-section mt-4 text-[clamp(44px,4.9vw,76px)] text-ink">
              Mornings,
              <br />
              <span className="accent">rewritten.</span>
            </h2>
            <p className="mt-5 max-w-[330px] text-[16px] leading-[1.55] text-ink/70">
              What changes when the whole shelf becomes one capsule, in our subscribers’ words.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e7dcc4] py-2 pr-6 pl-2">
              <div className="flex">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <img
                    key={n}
                    src={`/images/avatar-${n}.jpg`}
                    alt=""
                    className="-ml-2 h-9 w-9 rounded-full border-2 border-[#e7dcc4] object-cover first:ml-0"
                  />
                ))}
              </div>
              <p className="text-[13px] leading-[1.3] text-ink/75">
                Different people, different
                <br />
                mornings, <span className="font-serif text-[1.1em] text-brand italic">one capsule.</span>
              </p>
            </div>
            <div className="mt-9">
              <button
                onClick={() => scrollToTarget('#shop')}
                className="group inline-flex items-center gap-2 border-b-2 border-brand/70 pb-1.5 text-[15px] font-semibold text-ink"
              >
                Make the swap <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          {REVIEWS.map((r, i) => {
            const t = THEMES[r.theme]
            return (
              <figure
                key={r.name}
                data-t="card"
                className={`sticky mb-[18vh] origin-top rounded-[26px] p-7 shadow-[0_40px_70px_-40px_rgba(60,40,10,0.55)] last:mb-0 md:p-9 ${t.card}`}
                style={{ top: `calc(18vh + ${i * 14}px)` }}
              >
                <div className="flex items-start justify-between">
                  <Quote size={30} className={t.quote} />
                  <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase ${t.tag}`}>{r.tag}</span>
                </div>
                <blockquote className="mt-7 font-display text-[clamp(20px,1.75vw,26px)] leading-[1.38] font-medium tracking-[-0.02em]">
                  {r.quote}
                </blockquote>
                <figcaption className={`mt-8 flex items-center justify-between border-t pt-5 ${t.line}`}>
                  <span className="flex items-center gap-3">
                    <img src={r.avatar} alt="" className="h-11 w-11 rounded-full border-2 border-white/40 object-cover" />
                    <span>
                      <span className="block text-[15px] font-semibold">{r.name}</span>
                      <span className={`block text-[13px] ${t.meta}`}>{r.role}</span>
                    </span>
                  </span>
                  <Sun size={22} className={t.sun} />
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
