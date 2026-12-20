import { useRef, useState } from 'react'
import { gsap, useGSAP, ANY_MOTION } from '../lib/gsap'
import { useCart, PRICES, type Plan } from '../lib/cart'
import { Bolt, Check, Leaf, Lock, Minus, PayBadges, Plus, Shield, Truck } from '../components/icons'

const GALLERY = [
  { src: '/images/product-1.jpg', alt: 'Nuva bottle on a travertine block with olive leaf shadows' },
  { src: '/images/ritual-2.jpg', alt: 'Nuva bottle tipped over with capsules and its cap' },
  { src: '/images/ritual-4.jpg', alt: 'Nuva bottle standing in shallow water' },
  { src: '/images/ritual-1.jpg', alt: 'A hand holding one Nuva capsule next to a glass of water' },
  { src: '/images/ritual-3.jpg', alt: 'Spinach, almonds, blueberries, turmeric and capsules' },
]

const TAGS = ['23 nutrients', '1 capsule a day', 'Vegan', '30-day supply']

function Radio({ on }: { on: boolean }) {
  return (
    <span className={`grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors ${on ? 'border-forest' : 'border-ink/30'}`}>
      <span className={`h-[10px] w-[10px] rounded-full bg-forest transition-transform duration-300 ${on ? 'scale-100' : 'scale-0'}`} />
    </span>
  )
}

export default function Product() {
  const root = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [active, setActive] = useState(0)
  const [plan, setPlan] = useState<Plan>('subscribe')
  const [qty, setQty] = useState(1)
  const { add } = useCart()

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' }, defaults: { ease: 'expo.out', duration: 1.1 } })
          .from(q('[data-b="media"]'), { y: 60, autoAlpha: 0, clipPath: 'inset(10% 10% 10% 10% round 28px)' }, 0)
          .from(q('[data-b="thumb"]'), { y: 24, autoAlpha: 0, stagger: 0.05 }, 0.2)
          .from(q('[data-b="info"] > *'), { y: 30, autoAlpha: 0, stagger: 0.05 }, 0.1)
      })
    },
    { scope: root },
  )

  const pick = (i: number) => {
    if (i === active) return
    setActive(i)
    if (imgRef.current) gsap.fromTo(imgRef.current, { autoAlpha: 0.2, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out' })
  }

  const price = PRICES[plan] * qty

  return (
    <section id="shop" ref={root} className="bg-cream pt-[clamp(60px,6vw,100px)] pb-[clamp(80px,8vw,130px)]">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div>
          <div data-b="media" className="relative overflow-hidden rounded-[28px] bg-sand">
            <img ref={imgRef} src={GALLERY[active].src} alt={GALLERY[active].alt} className="aspect-[1/1.07] w-full object-cover" />
            <span className="absolute top-4 left-4 rounded-full bg-cream/85 px-3 py-1.5 text-[12px] font-medium text-ink backdrop-blur">
              30-day supply
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2.5">
            {GALLERY.map((g, i) => (
              // GSAP animates the wrapper; the button keeps its own CSS transitions.
              <div key={g.src} data-b="thumb">
                <button
                  onClick={() => pick(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-pressed={i === active}
                  className={`block w-full overflow-hidden rounded-[14px] border-2 transition-[border-color,opacity] duration-300 ${
                    i === active ? 'border-forest' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={g.src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div data-b="info" className="lg:pt-2">
          <p className="eyebrow text-ink/70">Nuva Daily Complete · 30 capsules</p>
          <h2 className="h-section mt-4 text-[clamp(40px,4.3vw,66px)] text-ink">
            Your whole shelf,
            <br />
            <span className="accent">in one.</span>
          </h2>
          <p className="mt-5 max-w-[470px] text-[16px] leading-[1.6] text-ink/70">
            23 essential vitamins and minerals in one clean, vegan capsule. Take it with breakfast and you’re done for the day.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <span key={t} className="rounded-full border border-ink/12 px-3 py-1.5 text-[12px] text-ink/75">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Purchase option">
            <button
              role="radio"
              aria-checked={plan === 'subscribe'}
              onClick={() => setPlan('subscribe')}
              className={`flex w-full items-start gap-4 rounded-[18px] border-[1.5px] p-5 text-left transition-all duration-300 ${
                plan === 'subscribe' ? 'border-forest bg-paper shadow-[0_20px_40px_-28px_rgba(30,57,46,0.6)]' : 'border-transparent bg-paper/70 hover:bg-paper'
              }`}
            >
              <span className="mt-[3px]">
                <Radio on={plan === 'subscribe'} />
              </span>
              <span className="flex-1">
                <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  Subscribe &amp; save
                  <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">Save 13%</span>
                </span>
                <span className="mt-0.5 block text-[13px] text-ink/60">Delivered monthly · $1.30 a day</span>
                <span className="mt-3 block space-y-1.5 text-[13px] text-ink/75">
                  <span className="flex items-center gap-2">
                    <Check size={13} className="text-brand" /> Skip, pause or cancel anytime
                  </span>
                  <span className="flex items-center gap-2">
                    <Check size={13} className="text-brand" /> Compostable refill pouch every month
                  </span>
                </span>
              </span>
              <span className="text-right">
                <span className="block font-display text-[26px] leading-none font-bold tracking-[-0.03em] text-ink">$39</span>
                <span className="text-[13px] text-ink/45 line-through">$45</span>
              </span>
            </button>

            <button
              role="radio"
              aria-checked={plan === 'once'}
              onClick={() => setPlan('once')}
              className={`flex w-full items-center gap-4 rounded-[18px] border-[1.5px] p-5 text-left transition-all duration-300 ${
                plan === 'once' ? 'border-forest bg-paper shadow-[0_20px_40px_-28px_rgba(30,57,46,0.6)]' : 'border-transparent bg-paper/70 hover:bg-paper'
              }`}
            >
              <Radio on={plan === 'once'} />
              <span className="flex-1">
                <span className="block text-[15px] font-semibold text-ink">One-time purchase</span>
                <span className="mt-0.5 block text-[13px] text-ink/60">Single 30-day bottle · $1.50 a day</span>
              </span>
              <span className="font-display text-[26px] font-bold tracking-[-0.03em] text-ink">$45</span>
            </button>
          </div>

          <div className="mt-4 flex gap-2.5">
            <div className="flex h-[58px] items-center rounded-full border border-ink/12 bg-paper/70 px-2">
              <button onClick={() => setQty((v) => Math.max(1, v - 1))} aria-label="Decrease quantity" className="grid h-10 w-10 place-items-center rounded-full text-ink/70 hover:bg-ink/5">
                <Minus size={13} />
              </button>
              <span className="w-7 text-center text-[15px] font-medium tabular-nums" aria-live="polite">
                {qty}
              </span>
              <button onClick={() => setQty((v) => Math.min(9, v + 1))} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center rounded-full text-ink/70 hover:bg-ink/5">
                <Plus size={13} />
              </button>
            </div>
            <button onClick={() => add(plan, qty)} className="btn btn-brand h-[58px] flex-1 text-[16px]">
              Add to cart
              <span className="h-4 w-px bg-white/40" />
              <span className="tabular-nums">${price}</span>
            </button>
          </div>
          <div>
            <button
              onClick={() => add(plan, qty)}
              className="btn mt-2.5 h-[54px] w-full bg-forest text-[15px] text-cream hover:bg-forest-2"
            >
              <Bolt size={14} /> Buy now <span className="text-cream/60">· express checkout</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 text-[12px] text-ink/60">
              <Lock /> Secure checkout
            </span>
            <PayBadges />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-ink/10 pt-5 text-[12.5px] text-ink/70 sm:grid-cols-3">
            <span className="flex items-center gap-2">
              <Truck size={16} className="text-brand" /> Free shipping over $35
            </span>
            <span className="flex items-center gap-2">
              <Shield size={16} className="text-brand" /> 30-day money-back
            </span>
            <span className="flex items-center gap-2">
              <Leaf size={16} className="text-brand" /> Compostable refills
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
