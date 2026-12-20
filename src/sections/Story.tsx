import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP, DESKTOP_MOTION, ANY_MOTION, scrollToTarget } from '../lib/gsap'
import { ArrowRight, Mouse, PillIcon, Sun } from '../components/icons'

/** Vitamin chips that drift in for "the average shelf" scene (positions in % of the stage). */
const CHIPS = [
  { label: 'Vitamin C', x: 25, y: 28, r: -3, s: 1 },
  { label: 'Vitamin D3', x: 50, y: 30, r: -20, s: 0.78 },
  { label: 'B12', x: 70, y: 33, r: -8, s: 0.8 },
  { label: 'Iron', x: 12, y: 47, r: 0, s: 0.95 },
  { label: 'Magnesium', x: 82, y: 47, r: 13, s: 0.9 },
  { label: 'Folate', x: 17, y: 69, r: -4, s: 1 },
  { label: 'Zinc', x: 80, y: 66, r: 5, s: 0.88 },
  { label: 'Omega-3', x: 37, y: 81, r: 0, s: 1 },
  { label: 'Biotin', x: 62, y: 80, r: -8, s: 0.95 },
]

export const FEATURES = [
  { n: '01', title: 'Complete', text: '23 essential vitamins & minerals in active, body-ready forms.' },
  { n: '02', title: 'One a day', text: 'One capsule with breakfast. Nothing to sort or remember.' },
  { n: '03', title: 'Clean', text: 'Vegan capsule. No fillers, binders, sugar or artificial colours.' },
  { n: '04', title: 'Slow-release', text: "A delayed-release shell that's gentle on the stomach." },
]

function Chip({ label, className = '', style }: { label: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-paper py-[9px] pr-4 pl-3 text-[15px] font-medium whitespace-nowrap text-ink shadow-[0_14px_30px_-14px_rgba(80,55,20,0.45),0_2px_6px_-2px_rgba(80,55,20,0.18)] ${className}`}
      style={style}
    >
      <PillIcon />
      {label}
    </span>
  )
}

function FeatureCard({ f }: { f: (typeof FEATURES)[number] }) {
  return (
    <div className="card-soft rounded-[18px] px-5 pt-4 pb-5 backdrop-blur-sm">
      <span className="font-mono text-[11px] tracking-[0.12em] text-brand">[{f.n}]</span>
      <h3 className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.03em] text-ink">{f.title}</h3>
      <p className="mt-1 text-[14px] leading-[1.45] text-ink/70">{f.text}</p>
    </div>
  )
}

function HeroCopy() {
  return (
    <>
      <p className="max-w-[330px] text-[16px] leading-[1.55] text-ink/75">
        23 essential vitamins &amp; minerals, one clean capsule, every morning. Your entire supplement shelf —{' '}
        <em className="font-serif text-[1.12em]">finally</em> simplified.
      </p>
      <a
        href="#shop"
        onClick={(e) => {
          e.preventDefault()
          scrollToTarget('#shop')
        }}
        className="btn btn-brand mt-7 h-[54px] px-7 text-[16px]"
      >
        Start your ritual <ArrowRight className="arrow" />
      </a>
    </>
  )
}

function Badge() {
  return (
    <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/40 px-3.5 py-2 text-[12px] text-ink/80">
      <Sun size={14} className="text-brand" /> Nuva Daily Complete
    </span>
  )
}

export default function Story() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      // Page-load intro (desktop stage and mobile hero alike).
      mm.add(ANY_MOTION, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
          .from(q('[data-intro="line"]'), { yPercent: 110, stagger: 0.08 }, 0.15)
          .from(q('[data-intro="fade"]'), { y: 24, autoAlpha: 0, stagger: 0.08 }, 0.45)
          .from(q('[data-intro="bottle"]'), { y: 80, scale: 0.92, autoAlpha: 0, duration: 1.6 }, 0.1)
      })

      // The pinned story sequence.
      mm.add(DESKTOP_MOTION, () => {
        const W = () => window.innerWidth
        const H = () => window.innerHeight
        const win = q('[data-s="window"]')[0]

        gsap.set(q('[data-s="chip"]'), { autoAlpha: 0 })
        gsap.set(q('[data-s="capsule"], [data-s="t1"], [data-s="t2"], [data-s="bottle"], [data-s="glass"]'), {
          autoAlpha: 0,
        })
        gsap.set(q('[data-s="open"], [data-s="cap"], [data-s="spill"], [data-s="feature"], [data-s="land-text"], [data-s="green"]'), {
          autoAlpha: 0,
        })
        gsap.set(q('[data-s="sheet"]'), { y: () => H() })
        gsap.set(q('[data-s="formula-label"]'), { y: () => H() * 0.8, autoAlpha: 0 })
        gsap.set(win, { y: () => H() * 0.7, width: () => W() * 0.11, height: () => W() * 0.05, borderRadius: () => W() * 0.025 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: q('[data-s="stage"]')[0],
            start: 'top top',
            end: '+=800%',
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        // 1 · the shelf sheet rises with a curved top edge
        tl.to(q('[data-s="sheet"]'), { y: -180, duration: 1 }, 0)
          .to(q('[data-s="sheet"]'), { borderTopLeftRadius: '50% 40px', borderTopRightRadius: '50% 40px', duration: 0.4 }, 0.6)
          .to(q('[data-s="hero"]'), { y: () => -H() * 0.12, autoAlpha: 0.2, duration: 1 }, 0)

        // 2 · the heading leaves, then vitamin chips drift in
        q('[data-s="chip"]').forEach((el, i) => {
          const c = CHIPS[i]
          tl.fromTo(
            el,
            { autoAlpha: 0, scale: c.s * 0.6, x: (c.x - 50) * 6, y: 140 + i * 12, rotation: c.r * 3 },
            { autoAlpha: 1, scale: c.s, x: 0, y: 0, rotation: c.r, duration: 0.8, ease: 'power3.out' },
            1.35 + i * 0.05,
          )
        })
        tl.to(q('[data-s="shelf-h"]'), { autoAlpha: 0, y: -40, duration: 0.3 }, 1.05)

        // 3 · chips converge into one capsule
        q('[data-s="chip"]').forEach((el, i) => {
          tl.to(
            el,
            { left: '50%', top: '62%', scale: 0.25, rotation: 0, autoAlpha: 0, duration: 0.6, ease: 'power3.in' },
            2.1 + i * 0.025,
          )
        })
        tl.fromTo(
          q('[data-s="capsule"]'),
          { autoAlpha: 0, scale: 0.2, rotation: -50 },
          { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.55, ease: 'back.out(1.6)' },
          2.5,
        )
          .fromTo(q('[data-s="t1"]'), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 2.6)
          .to(q('[data-s="capsule"]'), { y: -14, rotation: 4, duration: 1.1, ease: 'sine.inOut' }, 3.05)

        // 4 · text swap
        tl.to(q('[data-s="t1"]'), { autoAlpha: 0, y: -40, duration: 0.3 }, 3.45)
          .fromTo(q('[data-s="t2"]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }, 3.6)

        // 5 · bottle rises; frosted "Twist. Pop. Pour." card
        tl.to(q('[data-s="t2"]'), { autoAlpha: 0, y: -50, duration: 0.35 }, 4.2)
          .to(q('[data-s="capsule"]'), { autoAlpha: 0, scale: 0.4, y: -120, duration: 0.4, ease: 'power2.in' }, 4.2)
          .fromTo(q('[data-s="bottle"]'), { autoAlpha: 1, y: () => H() * 0.75 }, { y: 0, duration: 0.6, ease: 'power3.out' }, 4.3)
          .fromTo(q('[data-s="glass"]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 4.55)

        // 6 · cap twists off and lands to the left
        tl.set(q('[data-s="bottle"]'), { autoAlpha: 0 }, 5.0)
          .set(q('[data-s="open"], [data-s="cap"]'), { autoAlpha: 1 }, 5.0)
          .to(q('[data-s="cap"]'), { rotation: 28, y: -50, duration: 0.3, ease: 'power2.out' }, 5.0)
          .to(q('[data-s="cap"]'), { x: () => -W() * 0.34, y: () => H() * 0.38, rotation: -12, scale: 0.85, duration: 0.55, ease: 'power2.in' }, 5.3)
          .to(q('[data-s="glass"]'), { autoAlpha: 0, y: -30, duration: 0.3 }, 5.3)

        // 7 · bottle tips over; capsules spill
        tl.to(q('[data-s="open"]'), { rotation: -90, x: () => W() * 0.09, y: () => H() * 0.27, scale: 0.92, duration: 0.6, ease: 'power2.in' }, 5.6)
          .to(q('[data-s="open"], [data-s="cap"]'), { autoAlpha: 0, duration: 0.15 }, 6.15)
          .fromTo(
            q('[data-s="spill"]'),
            { autoAlpha: 0, clipPath: 'inset(0% 0% 0% 45%)' },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.out' },
            6.1,
          )
          .fromTo(
            q('[data-s="feature"]'),
            { autoAlpha: 0, y: -50 },
            { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
            6.3,
          )

        // 8 · move up; "step inside the formula" capsule window
        tl.to(q('[data-s="spill-group"]'), { y: () => -H() * 1.05, duration: 0.6, ease: 'power2.in' }, 7.2)
          .to(q('[data-s="formula-label"]'), { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, 7.6)
          .to(win, { y: 0, duration: 0.6, ease: 'power3.out' }, 7.7)

        // 9 · the window opens to full screen
        tl.to(q('[data-s="formula-label"]'), { autoAlpha: 0, y: -40, duration: 0.3 }, 8.2)
          .to(win, { width: W, height: H, borderRadius: 0, duration: 0.8, ease: 'power3.inOut' }, 8.2)
          .fromTo(q('[data-s="land-img"]'), { scale: 1.35 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, 8.2)
          .fromTo(q('[data-s="land-text"]'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out' }, 8.75)

        // 10 · close back down: inset card → tall capsule → gone, into the green formula section
        tl.to(q('[data-s="land-text"]'), { autoAlpha: 0, y: -30, duration: 0.3 }, 9.5)
          .to(win, { width: () => W() - 48, height: () => H() - 48, borderRadius: 24, duration: 0.4 }, 9.55)
          .to(win, { width: () => W() * 0.3, height: () => H() * 0.58, borderRadius: () => W() * 0.15, duration: 0.5 }, 10.0)
          .to(win, { scale: 0.3, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 10.45)
          .to(q('[data-s="green"]'), { autoAlpha: 1, duration: 0.3 }, 10.55)

        // Everything from the converge onwards starts a little later, after the chips have settled.
        tl.shiftChildren(0.65, false, 2.05)
      })
    },
    { scope: root },
  )

  return (
    <section id="story" ref={root} className="relative">
      <span id="top" className="absolute top-0" />

      {/* ───────────── Desktop: pinned stage ───────────── */}
      <div data-s="stage" className="relative hidden h-screen overflow-hidden bg-cream motion-desk:block">
        {/* Hero */}
        <div data-s="hero" className="absolute inset-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_32%_42%_at_50%_58%,rgba(246,176,120,0.42),transparent_70%)]" />
          <div className="container-x relative h-full">
            <div data-intro="fade" className="absolute top-[15.5%]">
              <Badge />
            </div>
            <h1 className="h-display absolute top-[21%] text-[min(7.9vw,13.2vh)] text-forest">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro="line" className="block">One</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro="line" className="block">capsule.</span>
              </span>
            </h1>
            <p className="h-display absolute top-[53%] right-[clamp(20px,3.6vw,56px)] text-right text-[min(7.9vw,13.2vh)] text-forest">
              <span className="block overflow-hidden">
                <span data-intro="line" className="accent block pr-[0.06em] text-[1.04em] leading-[1.05]">Every</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro="line" className="block">vitamin.</span>
              </span>
            </p>
            <div data-intro="fade" className="absolute bottom-[6%] left-[clamp(20px,3.6vw,56px)]">
              <HeroCopy />
            </div>
            <div
              data-intro="fade"
              className="eyebrow absolute right-[clamp(20px,3.6vw,56px)] bottom-[6.5%] flex items-center gap-3 text-[12px] text-ink/70"
            >
              <Mouse /> Scroll to open
            </div>
          </div>
          <div data-intro="bottle" className="absolute top-[24%] left-1/2 h-[79%] -translate-x-1/2">
            <img src="/images/bottle-hero.png" alt="Nuva Daily Complete bottle" className="drop-bottle animate-float h-full w-auto" />
          </div>
        </div>

        {/* Shelf sheet with a curved top */}
        <div
          data-s="sheet"
          className="absolute top-0 left-[-15%] h-[calc(100%+200px)] w-[130%] bg-sand"
          style={{ borderTopLeftRadius: '50% 170px', borderTopRightRadius: '50% 170px' }}
        >
          <h2
            data-s="shelf-h"
            className="h-section absolute top-[calc(180px+40vh)] left-1/2 w-[70vw] -translate-x-1/2 -translate-y-1/2 text-center text-[min(3.7vw,6.4vh)] text-ink"
          >
            The average shelf holds <span className="accent">nine</span> bottles
            <br />
            and nine reminders.
          </h2>
        </div>

        {/* Vitamin chips */}
        {CHIPS.map((c) => (
          <div key={c.label} data-s="chip" className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
            <Chip label={c.label} className="-translate-x-1/2" />
          </div>
        ))}

        {/* One capsule */}
        <h2 data-s="t1" className="h-section absolute top-[33%] w-full text-center text-[min(4.6vw,7.6vh)] text-ink">
          Nuva holds <span className="accent">one</span> capsule.
        </h2>
        <h2 data-s="t2" className="h-section absolute top-[33%] w-full text-center text-[min(4.6vw,7.6vh)] text-ink">
          Open it. <span className="accent">Everything’s</span> inside.
        </h2>
        <img
          data-s="capsule"
          src="/images/capsule.png"
          alt=""
          className="drop-soft absolute top-[50%] left-[calc(50%-8vw)] w-[16vw]"
        />

        {/* Bottle, cap and the frosted card */}
        {/* Wrappers centre with CSS; GSAP only animates the element inside. */}
        <div className="absolute top-[15%] left-1/2 h-[36%] w-[min(42vw,620px)] -translate-x-1/2">
          <div
            data-s="glass"
            className="h-full w-full rounded-[22px] border border-white/60 bg-white/25 pt-[4.2vh] text-center shadow-[0_30px_60px_-30px_rgba(80,55,20,0.3)] backdrop-blur-md"
          >
            <h3 className="h-section text-[min(3.4vw,6vh)] text-ink">
              Twist. Pop. <span className="accent">Pour.</span>
            </h3>
            <p className="mt-2 text-[15px] text-ink/65">23 nutrients, released in one move.</p>
          </div>
        </div>
        <div className="pointer-events-none absolute top-[33%] left-1/2 h-[64%] -translate-x-1/2">
          <img data-s="bottle" src="/images/bottle.png" alt="" className="drop-bottle h-full w-auto" />
        </div>
        <div className="pointer-events-none absolute top-[33%] left-1/2 h-[64%] -translate-x-1/2">
          <img data-s="open" src="/images/bottle-open.png" alt="" className="drop-bottle h-full w-auto origin-bottom" />
          <div className="absolute top-[7.5%] left-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2">
            <img data-s="cap" src="/images/cap.png" alt="" className="drop-soft w-full" />
          </div>
        </div>

        {/* Spilled bottle + feature cards */}
        <div data-s="spill-group" className="absolute inset-0">
          <div className="container-x absolute inset-x-0 top-[13%] grid grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div key={f.n} data-s="feature">
                <FeatureCard f={f} />
              </div>
            ))}
          </div>
          <img data-s="spill" src="/images/bottle-spill.png" alt="" className="drop-soft absolute bottom-[-2%] left-0 w-full" />
        </div>

        {/* Step inside the formula */}
        <p data-s="formula-label" className="eyebrow absolute top-[20%] w-full text-center text-ink/70">
          Step inside the formula
        </p>
        <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div
          data-s="window"
          className="relative overflow-hidden rounded-full shadow-[0_20px_50px_-20px_rgba(60,40,10,0.45)]"
        >
          <img data-s="land-img" src="/images/landscape.jpg" alt="Sunset over rolling hills and a poppy field" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/30" />
          <div data-s="land-text" className="absolute inset-x-0 top-[44%] text-center text-white">
            <p className="eyebrow text-white/85">Sourced, not synthesised for show</p>
            <h2 className="h-section mt-4 text-[min(5.6vw,9.4vh)] drop-shadow-[0_4px_30px_rgba(0,0,0,0.25)]">
              Grown in sunlight.
              <br />
              <span className="font-serif font-normal tracking-[-0.01em] italic">Sealed</span> in one capsule.
            </h2>
          </div>
        </div>
        </div>

        {/* Hand-off colour into the formula section */}
        <div data-s="green" className="absolute inset-0 bg-forest" />
      </div>

      {/* ───────────── Mobile / reduced motion: static story ───────────── */}
      <div className="motion-desk:hidden">
        <div className="relative overflow-hidden bg-cream pt-28 pb-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_55%,rgba(246,176,120,0.35),transparent_70%)]" />
          <div className="container-x relative">
            <div data-intro="fade">
              <Badge />
            </div>
            <h1 className="h-display mt-6 text-[clamp(56px,15vw,120px)] text-forest">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro="line" className="block">One capsule.</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro="line" className="block">
                  <span className="accent">Every</span> vitamin.
                </span>
              </span>
            </h1>
            <img data-intro="bottle" src="/images/bottle-hero.png" alt="Nuva Daily Complete bottle" className="drop-bottle animate-float mx-auto my-8 w-[78%] max-w-[420px]" />
            <div data-intro="fade">
              <HeroCopy />
            </div>
          </div>
        </div>

        <div className="bg-sand py-20 text-center">
          <div className="container-x">
            <h2 className="h-section text-[clamp(30px,6vw,48px)]">
              The average shelf holds <span className="accent">nine</span> bottles and nine reminders.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {CHIPS.map((c) => (
                <Chip key={c.label} label={c.label} />
              ))}
            </div>
            <img src="/images/capsule.png" alt="" className="drop-soft mx-auto mt-14 w-[56%] max-w-[300px]" />
            <h2 className="h-section mt-6 text-[clamp(30px,6vw,48px)]">
              Nuva holds <span className="accent">one</span> capsule.
            </h2>
          </div>
        </div>

        <div className="bg-sand pb-20">
          <div className="container-x grid gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <FeatureCard key={f.n} f={f} />
            ))}
          </div>
          <img src="/images/bottle-spill.png" alt="Nuva bottle tipped over with capsules spilling out" className="mt-10 w-full" />
        </div>

        <div className="relative mx-4 overflow-hidden rounded-[24px]">
          <img src="/images/landscape.jpg" alt="Sunset over rolling hills and a poppy field" className="h-[70vh] w-full object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/15 px-6 text-center text-white">
            <p className="eyebrow text-white/85">Sourced, not synthesised for show</p>
            <h2 className="h-section mt-3 text-[clamp(34px,8vw,64px)]">
              Grown in sunlight. <span className="font-serif font-normal italic">Sealed</span> in one capsule.
            </h2>
          </div>
        </div>
        <div className="h-16 bg-cream" />
      </div>
    </section>
  )
}
