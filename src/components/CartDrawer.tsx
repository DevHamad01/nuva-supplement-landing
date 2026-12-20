import { useEffect, useRef, useState } from 'react'
import { gsap, setScrollLocked } from '../lib/gsap'
import { PRICES, useCart } from '../lib/cart'
import { Bag, Cross, Lock, Minus, Plus, Truck } from './icons'

export default function CartDrawer() {
  const { line, open, setOpen, setQty, remove } = useCart()
  const overlay = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [note, setNote] = useState(false)

  // Animate in/out; keep it mounted until the exit animation ends.
  useEffect(() => {
    if (open) setVisible(true)
  }, [open])

  useEffect(() => {
    if (!visible) return
    const ctx = gsap.context(() => {
      if (open) {
        setScrollLocked(true)
        gsap.fromTo(overlay.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
        gsap.fromTo(panel.current, { xPercent: 110 }, { xPercent: 0, duration: 0.7, ease: 'expo.out' })
        gsap.from('[data-c="item"]', { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.6, ease: 'expo.out', delay: 0.15 })
      } else {
        gsap.to(overlay.current, { autoAlpha: 0, duration: 0.3 })
        gsap.to(panel.current, {
          xPercent: 110,
          duration: 0.45,
          ease: 'power3.in',
          onComplete: () => {
            setVisible(false)
            setScrollLocked(false)
          },
        })
      }
    }, panel)
    return () => ctx.kill()
  }, [open, visible])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  if (!visible) return null

  const unit = line ? PRICES[line.plan] : 0
  const subtotal = line ? unit * line.qty : 0
  const saving = line && line.plan === 'subscribe' ? (PRICES.once - PRICES.subscribe) * line.qty : 0

  const checkout = () => {
    setNote(true)
    window.setTimeout(() => setNote(false), 2600)
  }

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Your cart">
      <div ref={overlay} onClick={() => setOpen(false)} className="absolute inset-0 bg-[#2b3a30]/45 backdrop-blur-[3px]" />
      <aside
        ref={panel}
        data-lenis-prevent
        className="absolute top-2.5 right-2.5 bottom-2.5 flex w-[min(440px,calc(100vw-20px))] flex-col overflow-hidden rounded-[22px] bg-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)]"
      >
        <header className="flex items-center justify-between px-6 pt-5 pb-4">
          <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em]">
            Your cart <span className="text-ink/50">({line?.qty ?? 0})</span>
          </h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5">
            <Cross size={14} />
          </button>
        </header>

        <div className="mx-4 flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-[12.5px] text-cream">
          <Truck size={15} className="text-butter" /> Free shipping on every Nuva order
        </div>

        <div className="flex-1 overflow-y-auto px-4 pt-4">
          {line ? (
            <div data-c="item" className="flex gap-4 rounded-[18px] border border-line bg-paper p-3">
              <div className="grid h-[88px] w-[76px] shrink-0 place-items-center rounded-[12px] bg-sand">
                <img src="/images/bottle.png" alt="" className="h-[78px] w-auto" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between gap-2">
                  <p className="text-[15px] font-semibold">Nuva Daily Complete</p>
                  <p className="text-right">
                    <span className="block font-display text-[17px] font-bold">${subtotal}</span>
                    {saving > 0 && <span className="block text-[12px] text-ink/45 line-through">${PRICES.once * line.qty}</span>}
                  </p>
                </div>
                <p className="text-[12.5px] text-ink/60">
                  {line.plan === 'subscribe' ? 'Subscribe & save · Delivered monthly' : 'One-time purchase · 30-day bottle'}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <div className="flex h-8 items-center rounded-full border border-ink/12 px-1">
                    <button onClick={() => setQty(line.qty - 1)} aria-label="Decrease quantity" className="grid h-6 w-6 place-items-center rounded-full hover:bg-ink/5">
                      <Minus size={11} />
                    </button>
                    <span className="w-6 text-center text-[13px] tabular-nums">{line.qty}</span>
                    <button onClick={() => setQty(line.qty + 1)} aria-label="Increase quantity" className="grid h-6 w-6 place-items-center rounded-full hover:bg-ink/5">
                      <Plus size={11} />
                    </button>
                  </div>
                  <button onClick={remove} className="text-[12.5px] text-ink/55 underline underline-offset-2 hover:text-ink">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div data-c="item" className="grid place-items-center gap-3 py-20 text-center text-ink/60">
              <Bag size={28} />
              <p className="text-[15px]">Your cart is empty.</p>
              <button onClick={() => setOpen(false)} className="text-[14px] font-semibold text-brand">
                Keep browsing
              </button>
            </div>
          )}
        </div>

        {line && (
          <footer data-c="item" className="border-t border-line px-6 pt-4 pb-5">
            <dl className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between">
                <dt className="text-ink/65">Subtotal</dt>
                <dd>${subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/65">Shipping</dt>
                <dd>Free</dd>
              </div>
              {saving > 0 && (
                <div className="flex justify-between">
                  <dt className="text-ink/65">Subscription saving</dt>
                  <dd className="text-brand">−${saving}</dd>
                </div>
              )}
            </dl>
            <button onClick={checkout} className="btn btn-brand mt-4 h-[54px] w-full text-[15px]">
              {note ? (
                'Demo store: checkout is turned off'
              ) : (
                <>
                  Checkout <span className="h-4 w-px bg-white/40" /> ${subtotal}
                </>
              )}
            </button>
            <p className="eyebrow my-3 text-center text-[10px] text-ink/45">Or express checkout</p>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={checkout} className="btn h-11 bg-[#5a31f4] text-[13px] font-semibold text-white italic">
                shop Pay
              </button>
              <button onClick={checkout} className="btn h-11 bg-ink text-[13px] font-semibold text-white">
                Apple Pay
              </button>
              <button onClick={checkout} className="btn h-11 border border-ink/15 bg-white text-[13px] font-semibold text-ink">
                G Pay
              </button>
            </div>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11.5px] text-ink/50">
              <Lock size={11} /> Secure checkout · 30-day money-back guarantee
            </p>
          </footer>
        )}
      </aside>
    </div>
  )
}
