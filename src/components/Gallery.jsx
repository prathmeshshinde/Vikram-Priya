import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { LeafSprig } from './Botanicals'
import { Reveal, SectionTitle } from './ui'
import { T } from '../lib/i18n'
import { S } from '../content/wedding'

/* ---------- illustrated placeholders (swap for photos via `photo`) ----------
   `slice` makes each drawing cover its parallax box like an object-cover photo;
   the default ("meet") letterboxes it and the gaps show as the art drifts. */
const Rings = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <rect width="240" height="300" fill="#4E5D46" />
    <circle cx="120" cy="150" r="110" fill="#5F6E56" />
    <g fill="none" strokeWidth="9">
      <circle cx="100" cy="150" r="38" stroke="#C8A97E" />
      <circle cx="140" cy="150" r="38" stroke="#E2CDA8" />
    </g>
    <path d="M140 108 l8 -10 l8 10 l-8 8z" fill="#FBF6EE" stroke="#C8A97E" />
    {[...Array(14)].map((_, i) => (
      <circle key={i} cx={30 + ((i * 37) % 190)} cy={40 + ((i * 53) % 230)} r="1.6" fill="#E2CDA8" opacity=".7" />
    ))}
  </svg>
)
const Haldi = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <rect width="240" height="300" fill="#F6E7B0" />
    <circle cx="120" cy="120" r="90" fill="#F2CF6B" opacity=".55" />
    {[[60, 70], [180, 60], [40, 200], [200, 210], [120, 40], [90, 250], [170, 260]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        {[...Array(12)].map((_, k) => (
          <ellipse key={k} rx="5" ry="13" cy="-9" fill={i % 2 ? '#E58F3A' : '#E8B33A'} transform={`rotate(${k * 30})`} />
        ))}
        <circle r="6" fill="#B5641F" />
      </g>
    ))}
    <path d="M70 170 h100 q -8 50 -50 50 q -42 0 -50 -50z" fill="#C8A97E" />
    <ellipse cx="120" cy="170" rx="50" ry="10" fill="#E8B33A" />
    <ellipse cx="120" cy="168" rx="40" ry="6" fill="#F2CF6B" />
  </svg>
)
const Kalash = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <rect width="240" height="300" fill="#EFE8DA" />
    <path d="M120 40 a80 80 0 0 1 80 80 v180 h-160 v-180 a80 80 0 0 1 80 -80z" fill="#E6D8C3" />
    {[-2, -1, 0, 1, 2].map((k) => (
      <path key={k} d="M120 112 c -6 -20 -4 -40 0 -54 c 4 14 6 34 0 54z" fill="#5F6E56" transform={`rotate(${k * 22} 120 118)`} />
    ))}
    <ellipse cx="120" cy="104" rx="20" ry="22" fill="#8A6A3E" />
    <path d="M100 96 q 20 -12 40 0" stroke="#6B5130" strokeWidth="2" fill="none" />
    <path d="M86 132 h68 q 22 26 18 60 q -6 42 -52 42 q -46 0 -52 -42 q -4 -34 18 -60z" fill="#C8A97E" />
    <path d="M86 132 h68 v10 h-68z" fill="#A68650" />
    <path d="M82 180 h76" stroke="#E2CDA8" strokeWidth="3" />
    <circle cx="120" cy="196" r="9" fill="#C0392B" opacity=".75" />
    {[...Array(40)].map((_, i) => (
      <ellipse key={i} cx={20 + ((i * 47) % 200)} cy={250 + ((i * 13) % 44)} rx="3" ry="1.6" fill="#FBF6EE" stroke="#E0D2BA" strokeWidth=".5" transform={`rotate(${i * 33} ${20 + ((i * 47) % 200)} ${250 + ((i * 13) % 44)})`} />
    ))}
  </svg>
)
const Botanica = () => (
  <div className="relative h-full w-full bg-[#F7F2E8]">
    <LeafSprig className="absolute left-2 top-6 w-44 rotate-[20deg] text-sage-500" />
    <LeafSprig className="absolute bottom-10 right-0 w-48 rotate-[200deg] text-sage-400" />
    <LeafSprig className="absolute left-10 top-1/2 w-36 -rotate-[30deg] text-gold" />
    <div className="absolute inset-6 rounded-[22px] border border-gold/50" />
  </div>
)
const River = () => (
  <svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
    <rect width="240" height="300" fill="#E9E1CF" />
    <circle cx="170" cy="80" r="28" fill="#F2CF6B" opacity=".8" />
    <path d="M0 150 q 50 -60 110 -10 q 40 -40 80 -10 q 30 -20 50 0 V300 H0Z" fill="#A3AF95" />
    <path d="M0 190 q 60 -40 120 0 q 60 -30 120 0 V300 H0Z" fill="#7C8B70" />
    <path d="M60 300 C 90 260, 140 240, 120 210 S 150 190, 240 200 V230 C 170 222, 150 236, 160 254 S 140 290, 130 300Z" fill="#BFD4CC" />
    <path d="M0 240 C 50 236, 90 226, 124 214" stroke="#BFD4CC" strokeWidth="10" fill="none" />
  </svg>
)

const SOON = { mr: 'फोटो लवकरच', en: 'Photo soon' }

const CARDS = [
  { id: 'couple', Art: Rings, title: { mr: 'विक्रम ♥ प्रियंका', en: 'Vikram ♥ Priyanka' }, note: SOON },
  { id: 'haldi', Art: Haldi, title: { mr: 'हळदीची सकाळ', en: 'Marigold haldi' }, note: SOON },
  { id: 'akshata', Art: Kalash, title: { mr: 'मंगल कलश व अक्षता', en: 'Kalash & akshata' }, note: SOON },
  { id: 'botanica', Art: Botanica, title: { mr: 'हिरवा व सोनेरी', en: 'Sage & gold' }, note: SOON },
  { id: 'krishna', Art: River, title: { mr: 'कृष्णेच्या काठी', en: 'By the Krishna' }, note: SOON },
]

const PARALLAX = 26 // px the artwork drifts per slide of distance from centre
const BLEED = 32 // px of extra artwork on each side of the card (the inset-x-[-32px] below)
const MAX_DRIFT = BLEED - 2 // stay just inside the bleed so sub-pixel rounding never exposes an edge

const nearestIndex = (el, step) => Math.max(0, Math.min(CARDS.length - 1, Math.round(el.scrollLeft / step)))

function Slide({ card, index, scrollX, step }) {
  // gentle horizontal parallax of the artwork inside each card, clamped to the bleed
  // so the card's own background never shows at the edge
  const x = useTransform([scrollX, step], ([v, s]) => {
    const drift = ((index * s - v) / s) * -PARALLAX
    return Math.max(-MAX_DRIFT, Math.min(MAX_DRIFT, drift))
  })
  const { Art } = card
  return (
    // fills the track's content box, which the track padding sizes to min(76%, 320px) and centres
    <figure className="relative w-full shrink-0 snap-center" data-slide>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-gold/40 shadow-card">
        <motion.div style={{ x }} className="absolute inset-y-0 inset-x-[-32px]">
          {card.photo ? <img src={card.photo} alt={card.title.en} className="h-full w-full object-cover" draggable="false" /> : <Art />}
        </motion.div>
        {!card.photo && (
          <span className="absolute left-3 top-3 flex max-w-[calc(100%-24px)] items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 text-[12px] text-white backdrop-blur-sm">
            <Camera size={13} /> <T t={card.note} inline />
          </span>
        )}
      </div>
      <figcaption className="mt-3 text-center">
        <T t={card.title} display className="text-[20px] text-ink" enClassName="text-[0.8em]" />
      </figcaption>
    </figure>
  )
}

export default function Gallery() {
  const section = useRef(null)
  const track = useRef(null)
  const step = useMotionValue(300) // px between neighbouring slides; re-measured on every layout change
  const [index, setIndex] = useState(0)

  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const leafY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const leafY2 = useTransform(scrollYProgress, [0, 1], [-30, 50])
  const { scrollX } = useScroll({ container: track })

  const go = (i) => {
    const el = track.current
    const n = Math.max(0, Math.min(CARDS.length - 1, i))
    const slide = el?.querySelectorAll('[data-slide]')[n]
    if (!slide) return
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: 'smooth' })
  }

  useEffect(() => {
    const el = track.current
    const slides = el.querySelectorAll('[data-slide]')
    const measure = () => {
      const d = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 0
      if (d > 0) step.set(d)
      setIndex(nearestIndex(el, step.get()))
    }
    const onScroll = () => setIndex(nearestIndex(el, step.get()))
    // Observe the track and a slide rather than the window: their size also changes when the
    // scrollbar returns after the curtain intro, on late layout shifts, and on hot reloads.
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    if (slides[0]) ro.observe(slides[0])
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', onScroll)
    }
  }, [step])

  // mouse drag-to-swipe on desktop (touch already scrolls natively)
  useEffect(() => {
    const el = track.current
    let down = null
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return
      down = { x: e.clientX, left: el.scrollLeft }
      el.style.scrollSnapType = 'none'
    }
    const onMove = (e) => {
      if (!down) return
      el.scrollLeft = down.left - (e.clientX - down.x)
    }
    const onUp = () => {
      if (!down) return
      down = null
      el.style.scrollSnapType = ''
      go(nearestIndex(el, step.get()))
    }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [step])


  return (
    <section ref={section} id="gallery" className="relative overflow-hidden py-16 sm:py-20">
      <motion.div style={{ y: leafY }} className="pointer-events-none absolute -left-10 top-10 w-48 text-sage-200" aria-hidden>
        <LeafSprig />
      </motion.div>
      <motion.div style={{ y: leafY2 }} className="pointer-events-none absolute -right-12 bottom-24 w-52 rotate-180 text-sage-200" aria-hidden>
        <LeafSprig />
      </motion.div>

      <div className="mx-auto max-w-[560px] px-5">
        <SectionTitle icon={Images} title={S.galleryTitle} sub={S.gallerySub} />
      </div>

      {/* the width cap lives on this wrapper so the track's % padding resolves against ≤720px, not the full section */}
      <Reveal className="mx-auto max-w-[720px]">
        <div
          ref={track}
          tabIndex={0}
          aria-label="Gallery"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(index + 1)
            if (e.key === 'ArrowLeft') go(index - 1)
          }}
          className="no-scrollbar relative flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-[max(12%,calc(50%-160px))] pb-2 active:cursor-grabbing"
        >
          {CARDS.map((c, i) => (
            <Slide key={c.id} card={c} index={i} scrollX={scrollX} step={step} />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="grid h-11 w-11 place-items-center rounded-full border border-sage-600/25 bg-white/60 text-sage-700 disabled:opacity-35" aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2" role="tablist">
            {CARDS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Slide ${i + 1}`}
                aria-selected={i === index}
                role="tab"
                className="grid h-6 place-items-center"
              >
                <motion.span animate={{ width: i === index ? 22 : 8, backgroundColor: i === index ? '#4E5D46' : '#C8A97E' }} className="block h-2 rounded-full" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} disabled={index === CARDS.length - 1} className="grid h-11 w-11 place-items-center rounded-full border border-sage-600/25 bg-white/60 text-sage-700 disabled:opacity-35" aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
