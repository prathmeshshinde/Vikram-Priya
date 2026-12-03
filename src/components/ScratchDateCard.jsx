import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Share2, Sparkles } from 'lucide-react'
import CalendarButton from './CalendarButton'
import { Reveal } from './ui'
import { T, toDeva, useLang, useText } from '../lib/i18n'
import { copyText, useToast } from '../lib/toast'
import { EVENTS, S } from '../content/wedding'

const HEART = 'M50 88 C 22 68, 2 50, 2 27 C 2 11, 14 1, 28 1 C 38 1, 46 7, 50 15 C 54 7, 62 1, 72 1 C 86 1, 98 11, 98 27 C 98 50, 78 68, 50 88 Z'
const THRESHOLD = 0.65
const GOLDS = ['#C8A97E', '#E2CDA8', '#A68650', '#4E5D46', '#E9C9BD', '#FBF6EE']

export function celebrate(el) {
  const r = el?.getBoundingClientRect()
  const origin = r
    ? { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight }
    : { x: 0.5, y: 0.5 }
  let petal
  try {
    petal = confetti.shapeFromPath({ path: 'M5 0 C 9 3, 10 8, 5 12 C 0 8, 1 3, 5 0Z' })
  } catch {
    petal = 'circle'
  }
  const base = { origin, colors: GOLDS, disableForReducedMotion: true, zIndex: 80 }
  confetti({ ...base, particleCount: 80, spread: 70, startVelocity: 36, scalar: 0.9 })
  confetti({ ...base, particleCount: 40, spread: 110, startVelocity: 26, shapes: [petal], scalar: 1.4, gravity: 0.7, drift: 0.4 })
  setTimeout(() => confetti({ ...base, particleCount: 30, spread: 140, startVelocity: 20, shapes: [petal], scalar: 1.2, gravity: 0.55 }), 220)
}

function DateFace() {
  const { mode } = useLang()
  const mr = mode !== 'en'
  return (
    <div className="flex flex-col items-center text-center leading-tight">
      <T t={{ mr: 'बुधवार', en: 'Wednesday' }} inline className="text-[13px] text-ink-soft" />
      <span className="font-display text-[58px] font-semibold lining-nums leading-[0.95] text-sage-700">{mr ? toDeva(30) : 30}</span>
      <T t={{ mr: 'डिसेंबर २०२६', en: 'Dec 2026' }} inline className="text-[15px] text-ink" />
      <span className="mt-1.5 h-px w-12 bg-gold" />
      <T t={{ mr: 'दुपारी ३:१०', en: '3:10 PM' }} inline className="mt-1 whitespace-nowrap text-[14px] font-semibold text-gold-deep" />
    </div>
  )
}

export default function ScratchDateCard() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const state = useRef({ drawing: false, last: null, total: 1, dpr: 1, lastCheck: 0, w: 0 })
  const [revealed, setRevealed] = useState(false)
  const [progress, setProgress] = useState(0)
  const toast = useToast()
  const text = useText()

  const paint = useCallback(() => {
    const c = canvas.current
    const box = wrap.current
    if (!c || !box) return
    const w = box.clientWidth
    const h = box.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    Object.assign(state.current, { dpr, w })
    c.width = Math.round(w * dpr)
    c.height = Math.round(h * dpr)
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, c.width, c.height)

    const heart = new Path2D(HEART)
    ctx.setTransform((dpr * w) / 100, 0, 0, (dpr * h) / 90, 0, 0)
    const g = ctx.createRadialGradient(38, 30, 4, 50, 45, 60)
    g.addColorStop(0, '#7C8B70')
    g.addColorStop(0.55, '#4E5D46')
    g.addColorStop(1, '#323D2C')
    ctx.fillStyle = g
    ctx.fill(heart)
    ctx.lineWidth = 1.6
    ctx.strokeStyle = '#C8A97E'
    ctx.stroke(heart)
    ctx.save()
    ctx.clip(heart)
    // glitter
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (let i = 0; i < (w * h) / 55; i++) {
      const x = Math.random() * w
      const y = Math.random() * h
      ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '226,205,168' : '200,169,126'},${0.25 + Math.random() * 0.6})`
      ctx.beginPath()
      ctx.arc(x, y, Math.random() * 1.3 + 0.3, 0, Math.PI * 2)
      ctx.fill()
    }
    // gloss
    const gl = ctx.createLinearGradient(0, 0, w, h)
    gl.addColorStop(0, 'rgba(255,255,255,.22)')
    gl.addColorStop(0.35, 'rgba(255,255,255,0)')
    ctx.fillStyle = gl
    ctx.fillRect(0, 0, w, h)
    ctx.restore()
    ctx.setTransform(1, 0, 0, 1, 0, 0)

    // count covered pixels once, so progress only measures the heart
    const data = ctx.getImageData(0, 0, c.width, c.height).data
    let n = 0
    for (let i = 3; i < data.length; i += 64) if (data[i] > 0) n++
    state.current.total = n || 1
    setProgress(0)
  }, [])

  useEffect(() => {
    if (revealed) return
    paint()
    const ro = new ResizeObserver(() => {
      if (wrap.current && Math.abs(wrap.current.clientWidth - state.current.w) > 2) paint()
    })
    ro.observe(wrap.current)
    return () => ro.disconnect()
  }, [paint, revealed])

  const done = useRef(false)
  const reveal = useCallback(() => {
    if (done.current) return
    done.current = true
    state.current.drawing = false
    setRevealed(true)
    celebrate(wrap.current)
    try {
      navigator.vibrate?.([12, 40, 12])
    } catch {
      /* ignore */
    }
  }, [])

  const measure = useCallback(() => {
    const c = canvas.current
    const ctx = c.getContext('2d', { willReadFrequently: true })
    const data = ctx.getImageData(0, 0, c.width, c.height).data
    let n = 0
    for (let i = 3; i < data.length; i += 64) if (data[i] > 0) n++
    const p = 1 - n / state.current.total
    setProgress(p)
    if (p >= THRESHOLD) reveal()
  }, [reveal])

  const point = (e) => {
    const r = canvas.current.getBoundingClientRect()
    const { dpr } = state.current
    return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]
  }

  const scratch = (from, to) => {
    const ctx = canvas.current.getContext('2d', { willReadFrequently: true })
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 36 * state.current.dpr
    ctx.beginPath()
    ctx.moveTo(...from)
    ctx.lineTo(...to)
    ctx.stroke()
  }

  const onDown = (e) => {
    if (revealed) return
    canvas.current.setPointerCapture?.(e.pointerId)
    state.current.drawing = true
    const p = point(e)
    state.current.last = p
    scratch(p, [p[0] + 0.1, p[1] + 0.1])
  }
  const onMove = (e) => {
    const s = state.current
    if (!s.drawing || revealed) return
    const p = point(e)
    scratch(s.last, p)
    s.last = p
    const now = performance.now()
    if (now - s.lastCheck > 140) {
      s.lastCheck = now
      measure()
    }
  }
  const onUp = () => {
    if (!state.current.drawing) return
    state.current.drawing = false
    measure()
  }

  const saveTheDate = async () => {
    const msg = text(S.shareText)
    const url = window.location.href.split('#')[0]
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Vikram & Priyanka · शुभविवाह', text: msg, url })
        return
      }
    } catch (err) {
      if (err?.name === 'AbortError') return
    }
    const ok = await copyText(`${msg}\n${url}`)
    toast(<T t={ok ? S.savedCopied : S.copyFailed} inline />, { error: !ok })
  }

  return (
    <section id="date" className="section">
      <Reveal className="card relative flex flex-col items-center px-6 pb-9 pt-10 text-center">
        <T t={S.scratchTitle} display as="h2" className="text-[30px] leading-tight text-ink" enClassName="font-script text-[1.15em] text-sage-700 !opacity-100" />
        <span className="mt-2 text-gold">✦</span>

        <div ref={wrap} className="relative mt-5 aspect-[100/90] w-[min(78vw,290px)] select-none">
          {/* hidden face */}
          <svg viewBox="0 0 100 90" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d={HEART} fill="#FBF6EE" stroke="#C8A97E" strokeWidth="1" />
            <path d={HEART} fill="none" stroke="#E6D8C3" strokeWidth=".6" transform="translate(50 45) scale(.92) translate(-50 -45)" />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-[16%]">
            <DateFace />
          </div>

          <AnimatePresence>
            {!revealed && (
              <motion.canvas
                ref={canvas}
                key="scratch"
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 h-full w-full cursor-grab touch-none active:cursor-grabbing"
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onPointerLeave={onUp}
                aria-label="Scratch card hiding the wedding date"
                role="img"
              />
            )}
          </AnimatePresence>

          {!revealed && progress < 0.05 && (
            <motion.div
              className="pointer-events-none absolute inset-0 flex items-center justify-center pb-6 text-parchment"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              <span className="flex flex-col items-center gap-1 text-[13px]">
                <Sparkles size={20} />
                <T t={S.scratchHelp} />
              </span>
            </motion.div>
          )}
        </div>

        {!revealed && (
          <div className="mt-5 flex flex-col items-center gap-3">
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-champagne" aria-hidden>
              <div className="h-full rounded-full bg-sage-600 transition-[width] duration-200" style={{ width: `${Math.min(100, (progress / THRESHOLD) * 100)}%` }} />
            </div>
            <button type="button" onClick={reveal} className="min-h-[44px] px-3 text-[14px] text-sage-700 underline decoration-gold/70 underline-offset-4">
              <T t={S.revealInstantly} inline />
            </button>
          </div>
        )}

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-6 flex w-full flex-col items-center gap-3"
            >
              <p className="flex items-center gap-2 font-display text-[18px] italic text-ink-soft">
                <Heart size={15} className="fill-blush text-blush" /> <span className="lining-nums">30 · 12 · 2026</span> <Heart size={15} className="fill-blush text-blush" />
              </p>
              <button type="button" className="btn-sage" onClick={saveTheDate}>
                <Share2 size={17} />
                <T t={S.saveTheDate} inline />
              </button>
              <CalendarButton events={[EVENTS.haldi, EVENTS.wedding]} variant="ghost" />
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  )
}
