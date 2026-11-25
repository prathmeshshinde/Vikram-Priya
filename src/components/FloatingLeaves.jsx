import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/** Slow ambient leaves drifting across the page. Off for reduced motion. */
export default function FloatingLeaves({ count = 7 }) {
  const reduce = useReducedMotion()
  const leaves = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: `${(i * 137) % 100}%`,
        size: 14 + ((i * 7) % 14),
        dur: 18 + ((i * 5) % 12),
        delay: -(i * 3.7),
        sway: 30 + ((i * 11) % 40),
        color: ['#7C8B70', '#A3AF95', '#C8A97E', '#5F6E56'][i % 4],
      })),
    [count],
  )
  if (reduce) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden>
      {leaves.map((l, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 30"
          width={l.size}
          height={l.size * 1.5}
          className="absolute -top-10 opacity-30"
          style={{ left: l.left }}
          animate={{ y: ['0vh', '115vh'], x: [0, l.sway, -l.sway / 2, l.sway / 3], rotate: [0, 120, 200, 320] }}
          transition={{ duration: l.dur, delay: l.delay, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M10 0 C 18 8, 18 20, 10 30 C 2 20, 2 8, 10 0Z" fill={l.color} />
          <path d="M10 3 V27" stroke="rgba(255,255,255,.4)" strokeWidth=".8" />
        </motion.svg>
      ))}
    </div>
  )
}
