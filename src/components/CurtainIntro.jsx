import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { Emblem, LeafPattern, LeafSprig } from './Botanicals'
import { T } from '../lib/i18n'
import { useMusic } from '../lib/music'
import { S } from '../content/wedding'

const fabric =
  'repeating-linear-gradient(90deg, #E9DDCA 0px, #FBF6EE 16px, #E3D5BE 34px, #F7EFE3 50px, #E9DDCA 66px)'

/**
 * Opening sequence:
 *   olive embossed doors + scalloped emblem  →  tap  →
 *   doors slide apart (GSAP)  →  cream drapes gather to the sides  →  overlay fades,
 *   handing over to the hero's tied-back drapes.
 */
export default function CurtainIntro({ onOpen, onDone }) {
  const root = useRef(null)
  const ctx = useRef(null)
  const reduce = useReducedMotion()
  const music = useMusic()
  const [opening, setOpening] = useState(false)

  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {}, root)
    return () => ctx.current?.revert()
  }, [])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  const open = () => {
    if (opening) return
    setOpening(true)
    // Start the song muted inside the tap itself, or browsers (iOS especially) block it.
    // It becomes audible when the drapes part to reveal the page (music.start below).
    music.prime()
    onOpen?.()
    try {
      navigator.vibrate?.(15)
    } catch {
      /* not supported */
    }

    if (reduce) {
      music.start() // the page is revealed straight away here
      gsap.to(root.current, { opacity: 0, duration: 0.4, onComplete: onDone })
      return
    }

    ctx.current.add(() => {
      gsap
        .timeline({ onComplete: onDone })
        .to('.emblem', { scale: 1.08, duration: 0.18, ease: 'power1.out' })
        .to('.emblem', { scale: 0.55, opacity: 0, duration: 0.45, ease: 'power2.in' })
        .to('.ribbon', { scaleY: 0, duration: 0.45, ease: 'power2.in' }, '<')
        .to('.hint', { opacity: 0, duration: 0.2 }, '<')
        .to('.door-l', { xPercent: -104, duration: 1.2, ease: 'power3.inOut' }, '-=0.1')
        .to('.door-r', { xPercent: 104, duration: 1.2, ease: 'power3.inOut' }, '<')
        .to('.drape-l', { scaleX: 0.17, skewY: -1.2, duration: 1.5, ease: 'power2.inOut' }, '-=0.35')
        .to('.drape-r', { scaleX: 0.17, skewY: 1.2, duration: 1.5, ease: 'power2.inOut' }, '<')
        .call(music.start, null, '<') // the drapes start parting: the page comes into view, so does the song
        .to(root.current, { opacity: 0, duration: 0.55, ease: 'power1.out' }, '-=0.45')
    })
  }

  return (
    <div ref={root} className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-label="Wedding invitation cover">
      {/* Cream drapes (sit under the doors) */}
      <div className="absolute inset-0 flex">
        {['l', 'r'].map((s) => (
          <div
            key={s}
            className={`drape-${s} relative h-full w-[calc(50%+2px)] ${s === 'r' ? '-ml-1' : ''}`}
            style={{
              background: fabric,
              transformOrigin: s === 'l' ? '0% 50%' : '100% 50%',
              boxShadow: s === 'l' ? 'inset -18px 0 24px -16px rgba(107,90,62,.45)' : 'inset 18px 0 24px -16px rgba(107,90,62,.45)',
            }}
          >
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#d9c7a6]/50 to-transparent" />
          </div>
        ))}
      </div>

      {/* Olive embossed doors */}
      {['l', 'r'].map((s) => (
        <div
          key={s}
          className={`door-${s} absolute inset-y-0 ${s === 'l' ? 'left-0' : 'right-0'} w-1/2 overflow-hidden text-sage-100`}
          style={{
            background: 'radial-gradient(120% 80% at 50% 40%, #5B6B52 0%, #4E5D46 45%, #3F4D38 100%)',
            boxShadow: s === 'l' ? 'inset -10px 0 18px -10px rgba(0,0,0,.45)' : 'inset 10px 0 18px -10px rgba(0,0,0,.45)',
          }}
        >
          <LeafPattern className="absolute inset-0" />
          <div className={`absolute inset-3 ${s === 'l' ? 'right-1' : 'left-1'} rounded-sm border border-gold/25`} />
          <LeafSprig className={`absolute ${s === 'l' ? '-left-4 top-10' : '-right-4 bottom-24'} w-40 opacity-30`} color="#DDE3D3" flip={s === 'r'} />
        </div>
      ))}

      {/* Ribbon down the seam */}
      <div className="ribbon pointer-events-none absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 origin-top">
        <div className="h-full w-full bg-gradient-to-r from-[#d9c7a6] via-[#f5ecdc] to-[#d9c7a6] shadow-[0_0_10px_rgba(0,0,0,.25)]" />
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/70" />
      </div>

      {/* Emblem */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <motion.button
          type="button"
          onClick={open}
          className="emblem relative grid h-[min(64vw,250px)] w-[min(64vw,250px)] place-items-center rounded-full"
          animate={reduce || opening ? undefined : { scale: [1, 1.035, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          aria-label="Tap to open the invitation"
        >
          <span className="absolute inset-[-14px] animate-ping rounded-full border border-gold/30 [animation-duration:2.8s] motion-reduce:hidden" />
          <Emblem className="absolute inset-0 h-full w-full drop-shadow-[0_14px_24px_rgba(20,24,16,.5)]" />
          <span className="relative flex flex-col items-center px-8 text-center">
            <span className="font-script text-[44px] leading-none text-sage-700">V&thinsp;·&thinsp;P</span>
            <span className="mt-1 font-devaDisplay text-[15px] text-gold-deep">॥ शुभविवाह ॥</span>
            <span className="mt-2 h-px w-16 bg-gold/60" />
            <T t={S.tapToOpen} className="mt-2 text-[12px] font-semibold text-sage-700" enClassName="font-sans" />
          </span>
        </motion.button>
        <p className="hint mt-8 rounded-full bg-black/15 px-4 py-1.5 text-[13px] text-sage-50/90 backdrop-blur-sm">
          Vikram &amp; Priyanka · 30.12.2026
        </p>
      </div>
    </div>
  )
}
