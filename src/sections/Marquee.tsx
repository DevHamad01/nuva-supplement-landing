import { Fragment, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, ANY_MOTION } from '../lib/gsap'
import { Burst } from '../components/icons'

const NUTRIENTS = ['Iodine', 'K2', 'Selenium', 'Vitamin D3', 'Magnesium', 'Zinc', 'Folate', 'B12', 'Vitamin C', 'Biotin']
const PROMISES = ['sugar free', 'vegan', 'no fillers', 'third-party tested', 'slow-release', 'gluten free', 'non-GMO']

export default function Marquee() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(ANY_MOTION, () => {
        const q = gsap.utils.selector(root)
        // Each track holds its content twice; moving it by half its width loops seamlessly.
        const a = gsap.fromTo(q('[data-m="a"]'), { xPercent: 0 }, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 })
        const b = gsap.fromTo(q('[data-m="b"]'), { xPercent: -50 }, { xPercent: 0, duration: 52, ease: 'none', repeat: -1 })
        // Scrolling speeds the rows up, then they ease back.
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 5)
            gsap.to([a, b], { timeScale: boost, duration: 0.2, overwrite: true })
            gsap.to([a, b], { timeScale: 1, duration: 1.2, delay: 0.2, ease: 'power2.out', overwrite: false })
          },
        })
        return () => st.kill()
      })
    },
    { scope: root },
  )

  const rowA = NUTRIENTS.map((n) => (
    <Fragment key={n}>
      <span>{n}</span>
      <Burst size={0} className="h-[0.62em] w-[0.62em] shrink-0 text-forest" />
    </Fragment>
  ))
  const rowB = PROMISES.map((n) => (
    <Fragment key={n}>
      <Burst size={0} className="h-[0.62em] w-[0.62em] shrink-0 text-brand" strokeWidth={1.6} />
      <span>{n}</span>
    </Fragment>
  ))

  return (
    <section ref={root} aria-label="What is in Nuva, and what is not" className="overflow-hidden bg-cream pt-[clamp(48px,6vw,80px)] pb-6">
      <div className="flex w-max">
        <div data-m="a" className="h-display flex shrink-0 items-center gap-[0.35em] pr-[0.35em] text-[clamp(44px,6.2vw,96px)] leading-[1.1] text-forest">
          {rowA}
          {rowA}
        </div>
      </div>
      <div className="mt-1 flex w-max">
        <div data-m="b" className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em] font-serif text-[clamp(42px,5.8vw,90px)] leading-[1.15] text-brand italic">
          {rowB}
          {rowB}
        </div>
      </div>
    </section>
  )
}
