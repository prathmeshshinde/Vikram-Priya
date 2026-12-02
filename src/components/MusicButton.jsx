import { motion } from 'framer-motion'
import { Music } from 'lucide-react'
import { useMusic } from '../lib/music'
import { useText } from '../lib/i18n'

const LABEL = {
  pause: { mr: 'संगीत थांबवा', en: 'Pause music' },
  play: { mr: 'संगीत सुरू करा', en: 'Play music' },
}

// four bars bouncing out of step (durations differ so they never line up)
const BARS = [0.9, 1.15, 0.75, 1.05]

/** Floating play / pause control for the background music (top-right) */
export default function MusicButton() {
  const { on, title, toggle } = useMusic()
  const text = useText()
  const label = text(on ? LABEL.pause : LABEL.play)
  return (
    <motion.button
      type="button"
      data-music-button
      onClick={toggle}
      aria-pressed={on}
      aria-label={title ? `${label} · ${title}` : label}
      title={title ? `♪ ${title}` : label}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-3 top-[max(12px,env(safe-area-inset-top))] z-[60] grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-[#FBF8F1]/90 text-sage-700 shadow-[0_12px_30px_-12px_rgba(36,33,30,.45)] backdrop-blur-md transition active:scale-95"
    >
      {on ? (
        <span className="flex h-4 items-end gap-[3px]" aria-hidden>
          {BARS.map((d, i) => (
            <span key={i} className="eq-bar h-full w-[3px] rounded-full bg-sage-600" style={{ animationDuration: `${d}s` }} />
          ))}
        </span>
      ) : (
        <Music size={18} strokeWidth={1.75} aria-hidden />
      )}
    </motion.button>
  )
}
