import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarPlus, Download, ExternalLink } from 'lucide-react'
import { T } from '../lib/i18n'
import { S } from '../content/wedding'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'

/** "Add to Calendar" with a small inline sheet: Google Calendar link or an .ics file */
export default function CalendarButton({ events, label = S.addToCalendar, variant = 'sage', className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <button type="button" className={variant === 'sage' ? 'btn-sage' : 'btn-ghost'} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <CalendarPlus size={17} />
        <T t={label} inline />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {events.map((ev) => (
                <a
                  key={ev.id}
                  className="btn-ghost text-[14px]"
                  href={googleCalendarUrl(ev)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={15} />
                  {events.length > 1 ? ev.title.split(' · ')[0] + ' · ' : ''}
                  Google Calendar
                </a>
              ))}
              <button type="button" className="btn-ghost text-[14px]" onClick={() => downloadIcs(events)}>
                <Download size={15} />
                <T t={S.icsCal} inline />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
