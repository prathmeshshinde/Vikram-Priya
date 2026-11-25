import { motion } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useLang } from '../lib/i18n'

const OPTIONS = [
  { id: 'mr', label: 'मराठी', font: 'font-deva' },
  { id: 'both', label: 'दोन्ही · Both', font: '' },
  { id: 'en', label: 'English', font: '' },
]

/** Floating Marathi / Both / English pill */
export default function LanguageBar() {
  const { mode, setMode } = useLang()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div
        role="radiogroup"
        aria-label="Language"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-gold/50 bg-[#FBF8F1]/90 p-1 shadow-[0_12px_30px_-12px_rgba(36,33,30,.45)] backdrop-blur-md"
      >
        <span className="grid h-9 w-9 place-items-center text-sage-600" aria-hidden>
          <Languages size={17} />
        </span>
        {OPTIONS.map((o) => {
          const on = mode === o.id
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setMode(o.id)}
              className={`relative h-10 rounded-full px-3.5 text-[14px] font-semibold transition-colors ${on ? 'text-parchment' : 'text-sage-700'} ${o.font}`}
            >
              {on && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-sage-700" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative whitespace-nowrap">{o.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
