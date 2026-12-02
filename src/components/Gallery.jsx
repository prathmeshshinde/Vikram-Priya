import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Images, Play, Video } from 'lucide-react'
import { LeafSprig } from './Botanicals'
import AlbumViewer from './AlbumViewer'
import { Reveal, SectionTitle } from './ui'
import { T, toDeva, useText } from '../lib/i18n'
import { S } from '../content/wedding'
import engagement1 from '../assets/gallery/engagement-1.jpg'
import engagement2 from '../assets/gallery/engagement-2.jpg'
import engagement3 from '../assets/gallery/engagement-3.jpg'
import engagement4 from '../assets/gallery/engagement-4.jpg'
import engagement5 from '../assets/gallery/engagement-5.jpg'
import prewedding1 from '../assets/gallery/prewedding-1.jpg'
import prewedding2 from '../assets/gallery/prewedding-2.jpg'
import prewedding3 from '../assets/gallery/prewedding-3.jpg'
import prewedding4 from '../assets/gallery/prewedding-4.jpg'
import prewedding5 from '../assets/gallery/prewedding-5.jpg'
import prewedding6 from '../assets/gallery/prewedding-6.jpg'
import prewedding7 from '../assets/gallery/prewedding-7.jpg'
import kelvanVideo from '../assets/gallery/Kelvan.mp4'
import kelvanPoster from '../assets/gallery/kelvan-poster.jpg'

/* ---------- illustrated cover for albums that have nothing in them yet ----------
   `slice` makes the drawing cover its parallax box like an object-cover photo;
   the default ("meet") letterboxes it and the gaps show as the art drifts. */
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

const SOON = { mr: 'लवकरच', en: 'Coming soon' }
const VIEW = { mr: 'अल्बम पहा', en: 'View album' }
const WATCH = { mr: 'व्हिडिओ पहा', en: 'Watch video' }

// "५ फोटो", "१ व्हिडिओ", or both, for the badge on an album's cover
const countLabel = (photos, videos) => {
  const mr = []
  const en = []
  if (photos) {
    mr.push(`${toDeva(photos)} फोटो`)
    en.push(`${photos} photo${photos > 1 ? 's' : ''}`)
  }
  if (videos) {
    mr.push(`${toDeva(videos)} व्हिडिओ`)
    en.push(`${videos} video${videos > 1 ? 's' : ''}`)
  }
  return { mr: mr.join(' · '), en: en.join(' · ') }
}

/*
 * The albums, in carousel order. Each album's `items` are photos ({ src, alt }) or videos
 * ({ type: 'video', src, poster, alt }); a video's `poster` is the still frame shown before
 * it plays. An album with items uses its first item as the cover and opens in the
 * full-screen viewer; an album without items shows its `Art` and a "coming soon" note.
 * To add more: put the files in src/assets/gallery/, import them above, list them in `items`.
 * The cover is cropped to the card; `focus` (a CSS object-position, default '50% 30%')
 * on the first item says which part to keep, e.g. '50% 92%' for a couple near the bottom.
 */
const ALBUMS = [
  {
    id: 'engagement',
    title: { mr: 'साक्षगंध', en: 'Engagement' },
    items: [
      { src: engagement1, alt: 'Vikram and Priyanka at their engagement, in front of the साक्षगंध सोहळा banner' },
      { src: engagement2, alt: 'Vikram and Priyanka seated beneath the golden P ♥ V monogram' },
      { src: engagement3, alt: 'Priyanka resting her hand on Vikram’s arm, both smiling down' },
      { src: engagement4, alt: 'Vikram on one knee, slipping the ring onto Priyanka’s finger on the stage' },
      { src: engagement5, alt: 'Vikram and Priyanka holding up their engagement rings beneath the साक्षगंध सोहळा banner' },
    ],
  },
  {
    id: 'prewedding',
    title: { mr: 'प्री-वेडिंग', en: 'Pre-wedding' },
    items: [
      {
        src: prewedding1,
        alt: 'Vikram in a white kurta and Priyanka in a red saree, sitting on the steps of a carved red-stone pavilion',
        focus: '50% 92%',
      },
      { src: prewedding2, alt: 'Black-and-white photo of Vikram on horseback at the beach, with Priyanka holding the reins' },
      { src: prewedding3, alt: 'Priyanka leading Vikram by the hand along the shore at sunset' },
      { src: prewedding4, alt: 'Vikram lifting Priyanka on the beach as she laughs' },
      { src: prewedding5, alt: 'Priyanka and Vikram walking hand in hand along the shore in the golden evening light' },
      { src: prewedding6, alt: 'Vikram resting his forehead against Priyanka’s as she smiles with her eyes closed, beside the red-stone pavilion' },
      { src: prewedding7, alt: 'Vikram and Priyanka standing back to back against a carved red-stone pillar, holding hands' },
    ],
  },
  {
    id: 'kelvan',
    title: { mr: 'केळवण', en: 'Kelvan' },
    items: [
      {
        type: 'video',
        src: kelvanVideo,
        poster: kelvanPoster,
        alt: 'Kelvan celebration video: Vikram and Priyanka welcomed home and seated at the decorated केळवण feast with family',
        focus: '50% 62%',
      },
    ],
  },
  { id: 'wedding', title: { mr: 'विवाह सोहळा', en: 'Wedding day' }, Art: Kalash, soon: SOON },
]

const PARALLAX = 26 // px the artwork drifts per slide of distance from centre
const BLEED = 32 // px of extra artwork on each side of the card (the inset-x-[-32px] below)
const MAX_DRIFT = BLEED - 2 // stay just inside the bleed so sub-pixel rounding never exposes an edge

const nearestIndex = (el, step) => Math.max(0, Math.min(ALBUMS.length - 1, Math.round(el.scrollLeft / step)))

function AlbumCard({ album, index, scrollX, step, onOpen }) {
  const text = useText()
  // gentle horizontal parallax of the cover inside each card, clamped to the bleed
  // so the card's own background never shows at the edge
  const x = useTransform([scrollX, step], ([v, s]) => {
    const drift = ((index * s - v) / s) * -PARALLAX
    return Math.max(-MAX_DRIFT, Math.min(MAX_DRIFT, drift))
  })
  const { Art } = album
  const items = album.items ?? []
  const count = items.length
  const videos = items.filter((it) => it.type === 'video').length
  const first = items[0]
  const cta = count && videos === count ? WATCH : VIEW // a videos-only album says "Watch video"
  const label = count ? countLabel(count - videos, videos) : SOON
  let BadgeIcon = Camera
  if (count) BadgeIcon = videos === count ? Video : Images

  const cover = (
    <>
      <motion.div style={{ x }} className="absolute inset-y-0 inset-x-[-32px]">
        {first ? (
          <img
            src={first.type === 'video' ? first.poster : first.src}
            alt=""
            style={{ objectPosition: first.focus ?? '50% 30%' }}
            className="h-full w-full object-cover"
            draggable="false"
          />
        ) : (
          <Art />
        )}
      </motion.div>
      <span className="absolute left-3 top-3 flex max-w-[calc(100%-24px)] items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 text-[12px] text-white backdrop-blur-sm">
        <BadgeIcon size={13} className="shrink-0" /> <T t={label} inline />
      </span>
      {first?.type === 'video' && (
        <span className="absolute left-1/2 top-[42%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white shadow-lg backdrop-blur-sm" aria-hidden>
          <Play size={22} className="ml-0.5" fill="currentColor" />
        </span>
      )}
      {count > 0 && (
        <span className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/50 to-transparent pb-3.5 pt-12">
          <span className="flex items-center gap-1.5 rounded-full bg-[#FBF8F1]/95 px-3.5 py-1.5 text-[13px] font-semibold text-sage-800 shadow-card">
            <T t={cta} inline /> <ArrowRight size={14} className="shrink-0" />
          </span>
        </span>
      )}
    </>
  )

  const frame = 'relative block aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-gold/40 shadow-card'
  return (
    // fills the track's content box, which the track padding sizes to min(76%, 320px) and centres
    <figure className="relative w-full shrink-0 snap-center" data-slide>
      {count ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${text(cta)}: ${text(album.title)}, ${text(label)}`}
          className={`${frame} cursor-pointer transition active:scale-[.985]`}
        >
          {cover}
        </button>
      ) : (
        <div className={frame}>{cover}</div>
      )}
      <figcaption className="mt-3 text-center">
        <T t={album.title} display className="text-[20px] text-ink" enClassName="text-[0.8em]" />
      </figcaption>
    </figure>
  )
}

export default function Gallery() {
  const section = useRef(null)
  const track = useRef(null)
  const step = useMotionValue(300) // px between neighbouring slides; re-measured on every layout change
  const dragged = useRef(false) // a mouse drag just swiped the carousel, so its click must not open an album
  const [index, setIndex] = useState(0)
  const [openId, setOpenId] = useState(null)
  const openAlbum = ALBUMS.find((a) => a.id === openId)
  const text = useText()

  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const leafY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const leafY2 = useTransform(scrollYProgress, [0, 1], [-30, 50])
  const { scrollX } = useScroll({ container: track })

  const go = (i) => {
    const el = track.current
    const n = Math.max(0, Math.min(ALBUMS.length - 1, i))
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
      dragged.current = false
      el.style.scrollSnapType = 'none'
    }
    const onMove = (e) => {
      if (!down) return
      if (Math.abs(e.clientX - down.x) > 6) dragged.current = true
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
          {ALBUMS.map((a, i) => (
            <AlbumCard
              key={a.id}
              album={a}
              index={i}
              scrollX={scrollX}
              step={step}
              onOpen={() => {
                if (!dragged.current) setOpenId(a.id)
              }}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="grid h-11 w-11 place-items-center rounded-full border border-sage-600/25 bg-white/60 text-sage-700 disabled:opacity-35" aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2" role="tablist">
            {ALBUMS.map((a, i) => (
              <button
                key={a.id}
                type="button"
                onClick={() => go(i)}
                aria-label={text(a.title)}
                aria-selected={i === index}
                role="tab"
                className="grid h-6 place-items-center"
              >
                <motion.span animate={{ width: i === index ? 22 : 8, backgroundColor: i === index ? '#4E5D46' : '#C8A97E' }} className="block h-2 rounded-full" />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} disabled={index === ALBUMS.length - 1} className="grid h-11 w-11 place-items-center rounded-full border border-sage-600/25 bg-white/60 text-sage-700 disabled:opacity-35" aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>
      </Reveal>

      <AnimatePresence>{openAlbum && <AlbumViewer key={openAlbum.id} album={openAlbum} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </section>
  )
}
