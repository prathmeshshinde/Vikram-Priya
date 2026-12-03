import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, Landmark, MapPin, Navigation, Route } from 'lucide-react'
import { Reveal, SectionTitle } from './ui'
import { T, useLang } from '../lib/i18n'
import { copyText, useToast } from '../lib/toast'
import { LANDMARKS, ROUTES, S, WEDDING } from '../content/wedding'

// Schematic positions (not to scale)
const P = {
  mumbai: [52, 34],
  pune: [214, 52],
  satara: [196, 150],
  kashil: [176, 238],
  karad: [190, 332],
}
const PATHS = {
  satara: ['satara', 'kashil'],
  karad: ['karad', 'kashil'],
  pune: ['pune', 'satara', 'kashil'],
  mumbai: ['mumbai', 'pune', 'satara', 'kashil'],
}
const LABELS = {
  mumbai: { mr: 'मुंबई', en: 'Mumbai' },
  pune: { mr: 'पुणे', en: 'Pune' },
  satara: { mr: 'सातारा', en: 'Satara' },
  kashil: { mr: 'काशीळ', en: 'Kashil' },
  karad: { mr: 'कराड', en: 'Karad' },
}
const line = (ids) => ids.map((id, i) => `${i ? 'L' : 'M'}${P[id][0]} ${P[id][1]}`).join(' ')

function RouteMap({ active }) {
  const { mode } = useLang()
  const label = (id) => (mode === 'en' ? LABELS[id].en : LABELS[id].mr)
  return (
    <svg viewBox="0 0 300 360" className="h-auto w-full" role="img" aria-label="Schematic route map to Kashil">
      <defs>
        <pattern id="vm-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(124,139,112,.12)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="300" height="360" rx="20" fill="#F3EDE0" />
      <rect width="300" height="360" rx="20" fill="url(#vm-grid)" />
      {/* hills */}
      <path d="M0 120 q 30 -30 60 0 q 25 -24 50 4 V360 H0Z" fill="#DDE3D3" opacity=".55" />
      <path d="M0 250 q 40 -34 80 0 q 20 -18 40 6 V360 H0Z" fill="#BFC8B2" opacity=".35" />
      {/* Krishna + Urmodi */}
      <path d="M120 96 C 150 140, 150 170, 168 200 S 172 260, 190 290 S 210 330, 214 360" stroke="#A9C3BA" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
      <path d="M40 200 C 80 205, 120 222, 168 236" stroke="#A9C3BA" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".8" />
      <text x="214" y="300" fontSize="10" fill="#6E8F86" fontStyle="italic">{mode === 'en' ? 'Krishna' : 'कृष्णा'}</text>
      <text x="56" y="194" fontSize="10" fill="#6E8F86" fontStyle="italic">{mode === 'en' ? 'Urmodi' : 'उरमोडी'}</text>

      {/* base roads */}
      <path d={line(['mumbai', 'pune', 'satara', 'kashil', 'karad'])} stroke="#D9C7A6" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={line(['mumbai', 'pune', 'satara', 'kashil', 'karad'])} stroke="#FBF6EE" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
      <text x="214" y="106" fontSize="10" fill="#A68650" transform="rotate(80 214 106)">NH48</text>

      {/* active route */}
      <motion.path
        key={active}
        d={line(PATHS[active])}
        stroke="#4E5D46"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      />

      {Object.keys(P).map((id) => {
        const [x, y] = P[id]
        const isK = id === 'kashil'
        const on = PATHS[active][0] === id
        const left = id === 'kashil' || id === 'mumbai'
        return (
          <g key={id}>
            {!isK && <circle cx={x} cy={y} r={on ? 7 : 5} fill={on ? '#4E5D46' : '#FBF6EE'} stroke="#4E5D46" strokeWidth="2" />}
            <text
              x={left ? x - 14 : x + 13}
              y={y + 4}
              fontSize={isK ? 14 : 12}
              fontWeight={isK || on ? 700 : 500}
              textAnchor={left ? 'end' : 'start'}
              fill="#24211E"
              fontFamily={mode === 'en' ? 'Plus Jakarta Sans, sans-serif' : 'Noto Serif Devanagari, serif'}
            >
              {label(id)}
            </text>
          </g>
        )
      })}
      {/* venue pin */}
      <g transform={`translate(${P.kashil[0]} ${P.kashil[1]})`}>
        <circle r="14" fill="#C8A97E" opacity=".25">
          <animate attributeName="r" values="8;20;8" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".45;0;.45" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <path d="M0 6 C -8 -4, -9 -8, -9 -12 a9 9 0 0 1 18 0 C 9 -8, 8 -4, 0 6Z" fill="#A68650" stroke="#FBF6EE" strokeWidth="1.5" />
        <circle cy="-12" r="3.2" fill="#FBF6EE" />
      </g>
    </svg>
  )
}

export default function VenueExplorer() {
  const [active, setActive] = useState('satara')
  const { mode } = useLang()
  const toast = useToast()
  const route = ROUTES.find((r) => r.id === active)

  const copy = async () => {
    const text = mode === 'en' ? WEDDING.addressEn : mode === 'mr' ? WEDDING.addressMr : `${WEDDING.addressMr}\n${WEDDING.addressEn}`
    const ok = await copyText(text)
    toast(<T t={ok ? S.copied : S.copyFailed} inline />, { error: !ok })
  }

  const directions = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(route.origin)}&destination=${encodeURIComponent(WEDDING.mapsQuery)}&travelmode=driving`

  return (
    <section id="venue" className="section">
      <SectionTitle icon={MapPin} title={S.venueTitle} />

      <Reveal className="card overflow-hidden">
        {/* façade */}
        <div className="relative h-36 overflow-hidden bg-gradient-to-b from-sage-600 to-sage-700">
          <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d="M60 150 V70 h280 V150Z" fill="#EFE5D3" />
            <path d="M50 70 h300 l-12 -14 H62Z" fill="#E6D8C3" />
            <path d="M170 56 q30 -40 60 0Z" fill="#E6D8C3" />
            <circle cx="200" cy="18" r="4" fill="#C8A97E" />
            <path d="M200 22 v12" stroke="#C8A97E" strokeWidth="2" />
            {[80, 128, 176, 224, 272].map((x) => (
              <path key={x} d={`M${x} 150 V108 a24 24 0 0 1 48 0 V150Z`} fill="#D8CBB1" />
            ))}
            <path d="M0 150 q 30 -26 60 -4 q 20 -16 40 4Z" fill="#3F4D38" />
            <path d="M300 150 q 30 -30 60 -6 q 20 -14 40 6Z" fill="#3F4D38" />
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FBF8F1] to-transparent" />
        </div>

        <div className="px-6 pb-7 pt-2 text-center">
          <T t={S.venueName} display as="h3" className="text-[28px] leading-tight text-ink" enClassName="text-[0.75em]" />
          <T t={S.venueLine} as="p" className="mt-2 text-[15px] text-ink-soft" enClassName="text-[13px]" />
          <div className="mx-auto mt-6 grid max-w-[340px] gap-2.5">
            <button type="button" onClick={copy} className="btn-ghost">
              <Copy size={16} />
              <T t={S.copyAddress} inline />
            </button>
            <a href={WEDDING.mapsUrl} target="_blank" rel="noreferrer" className="btn-sage">
              <MapPin size={16} />
              <T t={S.openMaps} inline />
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div className="mb-4 flex flex-col items-center gap-1 text-center text-sage-700">
          <Route size={18} />
          <T t={S.routeTitle} display className="text-[24px]" enClassName="text-[0.75em]" />
        </div>

        <div role="tablist" aria-label="Coming from" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
          {ROUTES.map((r) => {
            const on = r.id === active
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(r.id)}
                className={`relative min-h-[44px] shrink-0 rounded-full px-4 text-[15px] font-semibold transition-colors ${on ? 'text-parchment' : 'border border-sage-600/25 bg-white/60 text-sage-700'}`}
              >
                {on && <motion.span layoutId="route-pill" className="absolute inset-0 rounded-full bg-sage-700" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <T t={r.name} inline className="relative" />
              </button>
            )
          })}
        </div>

        <div className="card mt-4 overflow-hidden">
          <div className="p-3">
            <RouteMap active={active} />
            <T t={S.mapNote} className="mt-1 block text-center text-[12px] text-ink-soft" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.3 }}
              className="space-y-3 border-t border-gold/25 px-5 pb-6 pt-4"
            >
              <p className="flex items-baseline justify-between gap-3">
                <T t={route.name} display className="text-[22px] text-ink" enClassName="text-[0.75em]" />
                <T t={route.distance} inline className="whitespace-nowrap text-[14px] font-semibold text-gold-deep" />
              </p>
              <T t={route.route} as="p" className="text-[15px] leading-relaxed text-ink" enClassName="text-[14px]" />
              <T t={route.vibe} as="p" className="rounded-2xl bg-parchment-200/80 px-4 py-3 text-[14px] italic text-sage-700" enClassName="text-[13px]" />
              <a href={directions} target="_blank" rel="noreferrer" className="btn-sage w-full">
                <Navigation size={16} />
                <T t={S.startDirections} inline />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6">
          <p className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-gold-deep">
            <Landmark size={16} />
            <T t={S.landmarkTitle} inline />
          </p>
          <ul className="space-y-2">
            {LANDMARKS.map((l, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-snug text-ink">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <T t={l} enClassName="text-[13px]" />
              </li>
            ))}
          </ul>
          <T t={{ mr: 'अंतर व वेळ अंदाजे आहेत; प्रवासापूर्वी Google Maps तपासा.', en: 'Distances and times are approximate — check Google Maps before you set off.' }} as="p" className="mt-4 text-[12px] text-ink-soft" />
        </div>
      </Reveal>
    </section>
  )
}
