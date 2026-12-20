import { useRef, useState, type MouseEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP, scrollToTarget } from '../lib/gsap'
import { useCart } from '../lib/cart'
import Logo from './Logo'
import { Bag, ChevronDown } from './icons'

const LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Formula', href: '#formula' },
  { label: 'Ritual', href: '#ritual' },
  { label: 'FAQ', href: '#faq' },
]

export default function Nav() {
  const ref = useRef<HTMLElement>(null)
  const [dark, setDark] = useState(false)
  const { count, setOpen } = useCart()

  useGSAP(() => {
    gsap.from(ref.current, { y: -40, autoAlpha: 0, duration: 1, ease: 'expo.out', delay: 0.2 })

    // Switch the pill to its dark style while it sits over a dark section.
    const triggers = gsap.utils.toArray<HTMLElement>('[data-nav="dark"]').map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 40px',
        end: 'bottom 40px',
        refreshPriority: -1,
        onToggle: (self) => setDark(self.isActive),
      }),
    )
    return () => triggers.forEach((t) => t.kill())
  })

  const go = (href: string) => (e: MouseEvent) => {
    e.preventDefault()
    scrollToTarget(href)
  }

  return (
    <header ref={ref} className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 lg:top-[22px]">
      <nav
        className={`pointer-events-auto flex items-center gap-1 rounded-full border py-[7px] pr-[7px] pl-5 backdrop-blur-xl transition-colors duration-500 ${
          dark
            ? 'border-white/10 bg-[#3f4f44]/70 text-cream shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]'
            : 'border-white/60 bg-cream/75 text-ink shadow-[0_10px_30px_-14px_rgba(80,60,20,0.35)]'
        }`}
      >
        <a href="#top" onClick={go('#top')} className="mr-5 text-[22px] leading-none" aria-label="Nuva home">
          <Logo className={dark ? 'text-cream' : 'text-forest'} />
        </a>
        <ul className="mr-5 hidden items-center gap-7 text-[14px] font-medium md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={go(l.href)} className="relative opacity-90 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#shop"
          onClick={go('#shop')}
          className="btn btn-brand h-[38px] gap-3 pr-[5px] pl-[18px] text-[14px]"
        >
          Buy now
          <span className="inline-flex h-[29px] items-center gap-1 rounded-full bg-white/20 px-2.5 text-[13px]">
            $39<span className="text-[10px] opacity-80">/mo</span>
            <ChevronDown size={10} />
          </span>
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label={`Open cart, ${count} items`}
          className={`relative ml-1.5 grid h-[38px] w-[38px] place-items-center rounded-full border transition-colors ${
            dark ? 'border-white/15 bg-white/10 hover:bg-white/20' : 'border-ink/10 bg-white/50 hover:bg-white'
          }`}
        >
          <Bag size={15} />
          <span
            key={count}
            className="absolute -top-1 -right-1 grid h-[17px] min-w-[17px] animate-[float-y_0.5s_ease-out_1] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white"
          >
            {count}
          </span>
        </button>
      </nav>
    </header>
  )
}
