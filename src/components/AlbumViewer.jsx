import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { T, toDeva, useLang, useText } from '../lib/i18n'
import { useMusic } from '../lib/music'

const LABEL = {
  close: { mr: 'बंद करा', en: 'Close' },
  prev: { mr: 'मागील', en: 'Previous' },
  next: { mr: 'पुढील', en: 'Next' },
}

/**
 * Full-screen viewer for one album's photos and videos. Swipe on touch (native scroll-snap),
 * arrows / keyboard on desktop, Esc or the backdrop to close. A video starts by itself when
 * the album opens on it, pauses when swiped away or closed, and the background music steps
 * aside while it plays. Rendered into <body> so no transformed ancestor can trap the fixed
 * overlay; mount it inside <AnimatePresence> for the fade-out.
 */
export default function AlbumViewer({ album, start = 0, onClose }) {
  const root = useRef(null)
  const track = useRef(null)
  const closeBtn = useRef(null)
  const videos = useRef([]) // <video> elements by item index
  const playing = useRef(false) // a video is playing, so the music is on hold
  const [index, setIndex] = useState(start)
  const { mode } = useLang()
  const text = useText()
  const { hold, release } = useMusic()
  const items = album.items
  const last = items.length - 1
  const num = (n) => (mode === 'mr' ? toDeva(n) : String(n))

  // open on the requested item without a visible scroll
  useLayoutEffect(() => {
    const t = track.current
    t.scrollLeft = start * t.clientWidth
  }, [start])

  // lock page scroll, move focus in, start a video the album opens on, and undo it all on close
  useEffect(() => {
    const before = document.activeElement
    const overflow = document.body.style.overflow
    const els = videos.current
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    els[start]?.play().catch(() => {}) // if the browser refuses, the guest taps play
    return () => {
      els.forEach((v) => v?.pause())
      if (playing.current) release()
      document.body.style.overflow = overflow
      before?.focus?.()
    }
  }, [start, release])

  // only the item on screen may keep playing
  useEffect(() => {
    videos.current.forEach((v, i) => i !== index && v && !v.paused && v.pause())
  }, [index])

  const close = () => {
    videos.current.forEach((v) => v?.pause()) // stop the sound now, not after the fade-out
    onClose()
  }

  const go = (n) => {
    const t = track.current
    const k = Math.max(0, Math.min(last, n))
    t.scrollTo({ left: k * t.clientWidth, behavior: 'smooth' })
  }

  // Keys are handled on the window, not the dialog: when the focused prev/next button turns
  // disabled at either end, the browser drops focus to <body> and the dialog would go deaf.
  useEffect(() => {
    const onKeyDown = (e) => {
      const onVideo = e.target?.tagName === 'VIDEO' // its own controls use the arrows to seek
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight' && !onVideo) go(index + 1)
      else if (e.key === 'ArrowLeft' && !onVideo) go(index - 1)
      else if (e.key === 'Tab') {
        // keep focus inside the dialog
        const f = [...root.current.querySelectorAll('button:not([disabled]), video')]
        if (!f.length) return
        const at = document.activeElement
        if (!root.current.contains(at) || (e.shiftKey && at === f[0]) || (!e.shiftKey && at === f.at(-1))) {
          e.preventDefault()
          ;(e.shiftKey ? f.at(-1) : f[0]).focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // ...so when a focused button turns disabled, move focus to the dialog itself first
  useEffect(() => {
    const at = document.activeElement
    if (at?.disabled || !root.current.contains(at)) root.current.focus()
  }, [index])

  const onVideoPlay = () => {
    playing.current = true
    hold()
  }
  const onVideoStop = () => {
    if (!playing.current) return
    playing.current = false
    release()
  }

  const navBtn = 'grid h-11 w-11 place-items-center rounded-full bg-white/10 text-parchment transition hover:bg-white/20 disabled:opacity-30'
  const media = 'max-h-full max-w-full rounded-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,.8)]'

  return createPortal(
    <motion.div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={text(album.title)}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex flex-col bg-[#1E2519]/95 text-parchment outline-none backdrop-blur-md"
    >
      <header className="flex items-center justify-between gap-3 px-4 pb-2 pt-[max(12px,env(safe-area-inset-top))]">
        <div className="min-w-0 pl-1">
          <T t={album.title} display inline className="block truncate text-[20px]" />
          {last > 0 && (
            <p className="text-[13px] text-parchment/65" aria-live="polite">
              {num(index + 1)} / {num(items.length)}
            </p>
          )}
        </div>
        <button ref={closeBtn} type="button" onClick={close} aria-label={text(LABEL.close)} className={navBtn}>
          <X size={20} />
        </button>
      </header>

      <motion.div
        ref={track}
        onScroll={() => setIndex(Math.round(track.current.scrollLeft / track.current.clientWidth))}
        initial={{ scale: 0.97 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto"
      >
        {items.map((it, i) => (
          <div
            key={it.src}
            role="presentation"
            // tapping the dark space around a photo closes the viewer (keyboard: Esc / Close)
            onClick={(e) => e.target === e.currentTarget && close()}
            className={`flex h-full w-full shrink-0 snap-center items-center justify-center px-3 sm:px-16 ${last > 0 ? 'py-2' : 'pb-[max(16px,env(safe-area-inset-bottom))] pt-2'}`}
          >
            {it.type === 'video' ? (
              <video
                ref={(el) => {
                  videos.current[i] = el
                }}
                src={it.src}
                poster={it.poster}
                controls
                playsInline
                preload={i === start ? 'auto' : 'metadata'}
                aria-label={it.alt}
                onPlay={onVideoPlay}
                onPause={onVideoStop}
                onEnded={onVideoStop}
                className={`${media} bg-black`}
              />
            ) : (
              <img src={it.src} alt={it.alt} loading={Math.abs(i - start) <= 1 ? 'eager' : 'lazy'} draggable="false" className={`${media} object-contain`} />
            )}
          </div>
        ))}
      </motion.div>

      {last > 0 && (
        <footer className="flex items-center justify-center gap-4 px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={text(LABEL.prev)} className={navBtn}>
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2" aria-hidden>
            {items.map((it, i) => (
              <span key={it.src} className={`h-2 rounded-full transition-all ${i === index ? 'w-5 bg-gold-light' : 'w-2 bg-parchment/35'}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} disabled={index === last} aria-label={text(LABEL.next)} className={navBtn}>
            <ChevronRight size={20} />
          </button>
        </footer>
      )}
    </motion.div>,
    document.body,
  )
}
