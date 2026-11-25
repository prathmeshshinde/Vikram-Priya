import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Clock, Hourglass, Shirt, Sparkles, Sun } from 'lucide-react'
import CalendarButton from './CalendarButton'
import { Reveal, SectionTitle } from './ui'
import { T, toDeva, useLang } from '../lib/i18n'
import { EVENTS, S, TIMELINE, WEDDING } from '../content/wedding'

const TARGET = new Date(WEDDING.muhurtaISO).getTime()

function remaining() {
  const ms = Math.max(0, TARGET - Date.now())
  return {
    done: ms === 0,
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

function Digits({ value }) {
  const { mode } = useLang()
  const reduce = useReducedMotion()
  const str = String(value).padStart(2, '0')
  const shown = mode === 'mr' ? toDeva(str) : str
  return (
    <span className="relative flex h-[46px] overflow-hidden font-display text-[40px] font-semibold leading-[46px] tabular-nums lining-nums text-sage-700">
      {shown.split('').map((ch, i) => (
        <span key={i} className="relative inline-block w-[0.62em] text-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={ch}
              className="inline-block"
              initial={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  )
}

function Countdown() {
  const [t, setT] = useState(remaining)
  useEffect(() => {
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [])

  if (t.done)
    return (
      <div className="card px-6 py-8 text-center">
        <T t={S.married} display className="text-[24px] text-sage-700" />
      </div>
    )

  const units = [
    [t.days, S.days],
    [t.hours, S.hours],
    [t.minutes, S.minutes],
    [t.seconds, S.seconds],
  ]
  return (
    <div className="grid grid-cols-4 gap-2.5" role="timer" aria-label={`${t.days} days ${t.hours} hours ${t.minutes} minutes to go`}>
      {units.map(([v, label], i) => (
        <div key={i} className="flex flex-col items-center rounded-2xl border border-gold/40 bg-[#FBF8F1] px-1 pb-2.5 pt-3 shadow-card">
          <Digits value={v} />
          <T t={label} className="mt-1 text-center text-[12px] leading-tight text-ink-soft" enClassName="text-[11px]" />
        </div>
      ))}
    </div>
  )
}

function TimelineCard({ ev, open, onToggle, last }) {
  const Icon = ev.id === 'haldi' ? Sun : Sparkles
  return (
    <li className="relative pl-12">
      {/* rail */}
      {!last && <span className="absolute left-[19px] top-11 h-[calc(100%-8px)] w-px bg-gradient-to-b from-gold/70 to-gold/10" />}
      <motion.span
        className="absolute left-0 top-2 grid h-10 w-10 place-items-center rounded-full border bg-parchment"
        animate={{
          borderColor: open ? ev.accent : 'rgba(200,169,126,.6)',
          boxShadow: open ? `0 0 0 6px ${ev.accent}22` : '0 0 0 0px rgba(0,0,0,0)',
        }}
      >
        <Icon size={18} style={{ color: ev.accent }} />
      </motion.span>

      <motion.div layout className="card overflow-hidden" style={{ borderColor: open ? `${ev.accent}66` : undefined }}>
        <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 px-5 py-4 text-left">
          <div className="flex-1">
            <T t={ev.name} display className="text-[24px] leading-tight text-ink" enClassName="text-[0.75em]" />
            <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[14px] font-semibold" style={{ color: ev.id === 'haldi' ? '#A6791A' : ev.accent }}>
              <Clock size={14} />
              <T t={ev.time} inline />
            </span>
          </div>
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-sage-600">
            <ChevronDown size={20} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="space-y-4 border-t border-gold/25 px-5 pb-5 pt-4" style={{ background: `linear-gradient(180deg, ${ev.accent}10, transparent)` }}>
                <div>
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold text-gold-deep">
                    <Sparkles size={14} /> <T t={S.vibe} inline />
                  </p>
                  <T t={ev.vibe} as="p" className="mt-1 text-[15px] leading-relaxed text-ink" enClassName="text-[14px]" />
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-[13px] font-semibold text-gold-deep">
                    <Shirt size={14} /> <T t={S.wear} inline />
                  </p>
                  <T t={ev.wear} as="p" className="mt-1 text-[15px] leading-relaxed text-ink" enClassName="text-[14px]" />
                </div>
                <div className="flex items-center gap-3">
                  <T t={S.palette} inline className="text-[13px] text-ink-soft" />
                  <div className="flex -space-x-1.5">
                    {ev.swatches.map((c, i) => (
                      <motion.span
                        key={c}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 400, damping: 18 }}
                        className="h-7 w-7 rounded-full border-2 border-[#FBF8F1] shadow"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
                <CalendarButton events={[EVENTS[ev.id]]} label={S.remindMe} variant="ghost" className="!items-start" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </li>
  )
}

export default function CountdownTimeline() {
  const [open, setOpen] = useState('wedding')
  return (
    <>
      <section id="countdown" className="section pt-6">
        <SectionTitle icon={Hourglass} title={S.countdownTitle} sub={S.countdownSub} />
        <Reveal>
          <Countdown />
        </Reveal>
      </section>

      <section id="timeline" className="section pt-4">
        <SectionTitle icon={Clock} title={S.timelineTitle} sub={S.timelineHint} />
        <Reveal>
          <ol className="space-y-5">
            {TIMELINE.map((ev, i) => (
              <TimelineCard key={ev.id} ev={ev} last={i === TIMELINE.length - 1} open={open === ev.id} onToggle={() => setOpen(open === ev.id ? null : ev.id)} />
            ))}
          </ol>
        </Reveal>
      </section>
    </>
  )
}
