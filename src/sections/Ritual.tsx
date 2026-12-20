import { useRef, type ComponentType } from 'react'
import { gsap, useGSAP, DESKTOP_MOTION } from '../lib/gsap'
import { Bolt, Calendar, Refresh, Sunrise } from '../components/icons'

const STEPS: { tag: string; title: string; text: string; img: string; Icon: ComponentType<{ size?: number }> }[] = [
  { tag: '07:30', title: 'Wake', text: 'One capsule with a glass of water at breakfast.', img: '/images/ritual-1.jpg', Icon: Sunrise },
  { tag: 'Day 07', title: 'Settle', text: 'Your body gets the same complete dose every single morning.', img: '/images/ritual-2.jpg', Icon: Calendar },
  { tag: 'Day 30', title: 'Feel it', text: 'Steady energy, fewer gaps, one less thing to think about.', img: '/images/ritual-3.jpg', Icon: Bolt },
  { tag: 'Day 31', title: 'Refill', text: 'A compostable refill pouch arrives before you run out.', img: '/images/ritual-4.jpg', Icon: Refresh },
]

export default function Ritual() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      mm.add(DESKTOP_MOTION, () => {
        const track = q('[data-r="track"]')[0]
        const distance = () => track.scrollWidth - window.innerWidth

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance() * 1.3}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        // Cards fade and shrink as they slide in behind the title.
        q('[data-r="card"]').forEach((card) => {
          gsap.to(card, {
            autoAlpha: 0.12,
            scale: 0.92,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: 'left 30%',
              end: 'left 2%',
              scrub: true,
            },
          })
        })

        gsap.from(q('[data-r="card"]'), {
          y: 80,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="ritual" ref={root} className="relative overflow-hidden bg-cream py-20 motion-desk:h-screen motion-desk:py-0">
      <div className="relative h-full motion-desk:flex motion-desk:items-center">
        {/* Title, with a fade so passing cards slip behind it */}
        <div className="container-x relative z-10 motion-desk:absolute motion-desk:inset-y-0 motion-desk:left-0 motion-desk:flex motion-desk:w-[34vw] motion-desk:max-w-none motion-desk:items-center motion-desk:bg-gradient-to-r motion-desk:from-cream motion-desk:from-75% motion-desk:to-transparent">
          <div>
            <p className="eyebrow text-ink/70">The Ritual</p>
            <h2 className="h-section mt-4 text-[clamp(40px,4.3vw,66px)] text-ink">
              Thirty
              <br />
              seconds
              <br />a <span className="accent">day.</span>
            </h2>
          </div>
        </div>

        <div
          data-r="track"
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[clamp(20px,3.6vw,56px)] pb-4 motion-desk:mt-0 motion-desk:overflow-visible motion-desk:pr-[8vw] motion-desk:pb-0 motion-desk:pl-[34vw]"
        >
          {STEPS.map(({ tag, title, text, img, Icon }) => (
            <article
              key={title}
              data-r="card"
              className="w-[78vw] shrink-0 snap-start rounded-[22px] border border-[#e3d7bf] bg-[#eee4d0] p-2.5 shadow-[0_30px_50px_-30px_rgba(80,55,20,0.45)] sm:w-[360px] motion-desk:w-[min(26vw,380px)]"
            >
              <div className="overflow-hidden rounded-[16px]">
                <img src={img} alt="" loading="lazy" className="aspect-[1/1.02] w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="relative px-3 pt-4 pb-4">
                <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-brand uppercase">
                  <span className="h-px w-3.5 bg-brand" />
                  {tag}
                </p>
                <h3 className="mt-1.5 font-display text-[24px] font-semibold tracking-[-0.03em] text-ink">{title}</h3>
                <p className="mt-1.5 max-w-[92%] text-[14px] leading-[1.5] text-ink/65">{text}</p>
                <span className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
