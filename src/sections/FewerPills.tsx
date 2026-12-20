import { useRef } from 'react'
import { gsap, useGSAP, DESKTOP_MOTION } from '../lib/gsap'

export default function FewerPills() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      mm.add(DESKTOP_MOTION, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', pin: true, scrub: 0.7 },
          })
          .fromTo(
            q('[data-p="card"]'),
            { clipPath: 'inset(16% 37% 12% 37% round 22px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1, ease: 'power2.inOut' },
          )
          .fromTo(q('[data-p="img"]'), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
          .fromTo(q('[data-p="bg"]'), { autoAlpha: 1 }, { autoAlpha: 0.55, duration: 1 }, 0)
          .from(q('[data-p="line"]'), { yPercent: 110, stagger: 0.1, duration: 0.45, ease: 'power3.out' }, 0.75)
          .to({}, { duration: 0.3 })
      })

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from(q('[data-p="line"]'), {
          yPercent: 110,
          stagger: 0.1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} data-nav="dark" className="relative overflow-hidden bg-[#3a3128] lg:h-screen">
      {/* Blurred copy of the photo fills the edges around the card */}
      <img
        data-p="bg"
        src="/images/man.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.55]"
      />
      <div className="relative h-full px-[clamp(16px,3.6vw,56px)] pt-[92px] pb-6 lg:pt-[86px] lg:pb-[2.5vh]">
        <div data-p="card" className="relative h-[78vh] overflow-hidden rounded-[24px] lg:h-full">
          <img
            data-p="img"
            src="/images/man.jpg"
            alt="A man laughing, holding a bottle of Nuva"
            className="absolute inset-0 h-full w-full object-cover object-[60%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-black/5 to-transparent" />
          <h2 className="h-display absolute bottom-[7%] left-[5%] text-[clamp(52px,6.6vw,104px)] text-cream">
            <span className="block overflow-hidden pb-[0.05em]">
              <span data-p="line" className="block">Fewer pills.</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-p="line" className="block">
                <span className="font-serif font-normal tracking-[-0.01em] text-butter italic">More</span> you.
              </span>
            </span>
          </h2>
        </div>
      </div>
    </section>
  )
}
