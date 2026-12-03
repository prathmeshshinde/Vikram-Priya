import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Flower2, Heart, MessageCircle, Send } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'
import { T, useText } from '../lib/i18n'
import { useToast } from '../lib/toast'
import { firebaseReady as SHARED } from '../lib/firebase'
import { BLESSINGS, S } from '../content/wedding'

const PAGE = 12 // wishes shown at first, and per "show more"
const LIMIT = 200 // newest wishes kept live on the wall
// what an empty wall says, by loading status
const EMPTY = {
  loading: S.wallLoading,
  error: S.wallError,
  ready: { mr: 'पहिला आशीर्वाद तुमचा असू द्या!', en: 'Be the first to bless the couple!' },
}

// Device-only fallback, used while Firebase isn't set up
const KEY = 'vp-blessings'
function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20)))
  } catch {
    /* storage unavailable — wall still works for this visit */
  }
}

const PETAL_COLORS = ['#E9C9BD', '#C8A97E', '#7C8B70', '#E2CDA8', '#F4E9DA']

function Burst({ id }) {
  const [parts] = useState(() =>
    Array.from({ length: 16 }, (_, i) => ({
      x: (Math.random() - 0.5) * 220,
      y: -120 - Math.random() * 160,
      r: (Math.random() - 0.5) * 220,
      s: 0.7 + Math.random() * 0.8,
      heart: i % 3 === 0,
      c: PETAL_COLORS[i % PETAL_COLORS.length],
      d: Math.random() * 0.15,
    })),
  )
  return (
    <div key={id} className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {parts.map((p, i) => (
        <motion.span
          key={i}
          className="absolute"
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: p.s, rotate: p.r }}
          transition={{ duration: 1.6, delay: p.d, ease: [0.2, 0.7, 0.3, 1] }}
        >
          {p.heart ? (
            <Heart size={18} fill={p.c} color={p.c} />
          ) : (
            <svg width="14" height="18" viewBox="0 0 10 12">
              <path d="M5 0 C 9 3, 10 8, 5 12 C 0 8, 1 3, 5 0Z" fill={p.c} />
            </svg>
          )}
        </motion.span>
      ))}
    </div>
  )
}

export default function BlessingsCard() {
  const [name, setName] = useState('')
  const [nameMissing, setNameMissing] = useState(false) // tried to send without a name
  const nameInput = useRef(null)
  const [msg, setMsg] = useState('')
  const [wall, setWall] = useState(() => (SHARED ? [] : load()))
  const [status, setStatus] = useState(SHARED ? 'loading' : 'ready') // loading | ready | error
  const [shown, setShown] = useState(PAGE)
  const [bursts, setBursts] = useState([])
  const [picked, setPicked] = useState(null)
  const api = useRef(null) // ../lib/blessings once loaded
  const reduce = useReducedMotion()
  const toast = useToast()
  const text = useText()

  // Load Firebase only now, after the page is up, and follow the wall live
  useEffect(() => {
    if (!SHARED) return
    let stop
    let gone = false
    const fail = (err) => {
      console.error('Blessings wall unavailable', err)
      if (!gone) setStatus('error')
    }
    import('../lib/blessings')
      .then((mod) => {
        if (gone) return
        api.current = mod
        stop = mod.watchBlessings(
          LIMIT,
          (list) => {
            setWall(list)
            setStatus('ready')
          },
          fail,
        )
      })
      .catch(fail)
    return () => {
      gone = true
      stop?.()
    }
  }, [])

  // The wish appears on the wall at once; if the server turns it down, it disappears again
  // and the guest gets their words back to retry.
  const send = async (entry) => {
    try {
      const { addBlessing } = api.current ?? (await import('../lib/blessings'))
      await addBlessing(entry)
    } catch (err) {
      console.error('Blessing not sent', err)
      toast(<T t={S.sendFailed} inline />, { error: true })
      setMsg((cur) => cur || entry.msg)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const m = msg.trim()
    const n = name.trim()
    if (!m) return
    if (!n) {
      // a name is required: point the guest at the field instead of sending
      setNameMissing(true)
      nameInput.current?.focus()
      return
    }
    const entry = { name: n.slice(0, 40), msg: m.slice(0, 240) }
    if (SHARED) void send(entry) // handles its own failure; no need to wait
    else {
      const next = [{ id: Date.now(), ...entry }, ...wall]
      setWall(next)
      save(next)
    }
    if (!reduce) {
      const b = Date.now()
      setBursts((x) => [...x, b])
      setTimeout(() => setBursts((x) => x.filter((v) => v !== b)), 2000)
    }
    toast(<T t={S.sentThanks} inline />)
    setMsg('')
    setPicked(null)
  }

  const waText = encodeURIComponent(`${msg.trim() || text(BLESSINGS[0])}${name.trim() ? ` — ${name.trim()}` : ''}\n॥ शुभविवाह ॥ Vikram & Priyanka`)

  return (
    <section id="blessings" className="section">
      <SectionTitle icon={Flower2} title={S.blessTitle} sub={S.blessSub} />

      <Reveal className="card relative px-5 pb-6 pt-6">
        <form onSubmit={submit} className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {BLESSINGS.map((b, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setPicked(i)
                  setMsg(text(b))
                }}
                className={`min-h-[40px] rounded-2xl border px-3 py-2 text-left text-[14px] leading-snug transition ${picked === i ? 'border-sage-600 bg-sage-600 text-parchment' : 'border-gold/40 bg-parchment text-ink hover:border-sage-400'}`}
              >
                <T t={b} enClassName="text-[12px]" />
              </button>
            ))}
          </div>

          <div>
            <label className="block">
              <span className="sr-only">{text(S.yourName)}</span>
              <input
                ref={nameInput}
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (e.target.value.trim()) setNameMissing(false)
                }}
                placeholder={text(S.yourName)}
                maxLength={40}
                autoComplete="name"
                aria-required="true"
                aria-invalid={nameMissing}
                aria-describedby={nameMissing ? 'bless-name-error' : undefined}
                className={`w-full rounded-2xl border bg-white/70 px-4 py-3 text-[16px] outline-none transition placeholder:text-ink-soft/60 focus:ring-2 ${nameMissing ? 'border-[#A14B3A] focus:border-[#A14B3A] focus:ring-[#A14B3A]/20' : 'border-gold/40 focus:border-sage-500 focus:ring-sage-200'}`}
              />
            </label>
            {nameMissing && (
              <p id="bless-name-error" role="alert" className="mt-1.5 pl-1 text-[13px] text-[#A14B3A]">
                <T t={S.nameNeeded} inline />
              </p>
            )}
          </div>
          <label className="block">
            <span className="sr-only">{text(S.yourWish)}</span>
            <textarea
              value={msg}
              onChange={(e) => {
                setMsg(e.target.value)
                setPicked(null)
              }}
              placeholder={text(S.yourWish)}
              maxLength={240}
              rows={3}
              className="w-full resize-none rounded-2xl border border-gold/40 bg-white/70 px-4 py-3 text-[16px] leading-relaxed outline-none transition placeholder:text-ink-soft/60 focus:border-sage-500 focus:ring-2 focus:ring-sage-200"
            />
            <span className="block text-right text-[12px] text-ink-soft">{msg.length}/240</span>
          </label>

          <div className="relative flex flex-wrap items-center justify-center gap-2.5">
            <AnimatePresence>
              {bursts.map((b) => (
                <Burst key={b} id={b} />
              ))}
            </AnimatePresence>
            <motion.button whileTap={{ scale: 0.94 }} type="submit" className="btn-sage disabled:opacity-50" disabled={!msg.trim()}>
              <Send size={16} />
              <T t={S.send} inline />
            </motion.button>
            <a href={`https://wa.me/?text=${waText}`} target="_blank" rel="noreferrer" className="btn-ghost">
              <MessageCircle size={16} />
              <T t={S.sendWhatsApp} inline />
            </a>
          </div>
        </form>
      </Reveal>

      <Reveal className="mt-8">
        <div className="mb-3 flex items-baseline justify-between">
          <T t={S.wallTitle} display className="text-[22px] text-ink" enClassName="text-[0.75em]" />
          {status === 'ready' && (
            <span className="text-[13px] text-gold-deep">
              {wall.length}
              {wall.length >= LIMIT && '+'} ♥
            </span>
          )}
        </div>
        {wall.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-gold/50 px-4 py-6 text-center text-[15px] text-ink-soft" aria-live="polite">
            <T t={EMPTY[status]} />
          </p>
        ) : (
          <ul className="grid gap-3">
            <AnimatePresence initial={false}>
              {wall.slice(0, shown).map((w, i) => (
                <motion.li
                  key={w.id}
                  layout
                  initial={{ opacity: 0, y: -14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="relative rounded-2xl border border-gold/30 bg-[#FBF8F1] px-4 py-3 shadow-card"
                  style={{ rotate: `${i % 2 ? 0.4 : -0.4}deg` }}
                >
                  <Heart size={14} className="absolute right-3 top-3 fill-blush text-blush" />
                  <p className="pr-6 text-[15px] leading-relaxed text-ink">{w.msg}</p>
                  {w.name && <p className="mt-1 font-display text-[16px] italic text-sage-700">— {w.name}</p>}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        {wall.length > shown && (
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn-ghost">
              <T t={S.wallMore} inline />
            </button>
          </div>
        )}
        <T t={SHARED ? S.wallNoteShared : S.wallNote} as="p" className="mt-3 text-center text-[12px] text-ink-soft" />
      </Reveal>
    </section>
  )
}
