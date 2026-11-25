import { createContext, useContext, useEffect, useState } from 'react'

// mode: 'mr' | 'en' | 'both'
const LangCtx = createContext({ mode: 'both', setMode: () => {} })

const KEY = 'vp-lang'
function initialMode() {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'mr' || v === 'en' || v === 'both') return v
  } catch {
    /* storage unavailable */
  }
  return 'both'
}

export function LangProvider({ children }) {
  const [mode, setMode] = useState(initialMode)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, mode)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = mode === 'en' ? 'en' : 'mr'
  }, [mode])
  return <LangCtx.Provider value={{ mode, setMode }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)

const DEVA = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']
export const toDeva = (s) => String(s).replace(/[0-9]/g, (d) => DEVA[d])

/** Plain string for attributes, aria-labels, share text… */
export function useText() {
  const { mode } = useLang()
  return (entry) => (mode === 'en' ? entry.en : entry.mr)
}

/**
 * Renders a bilingual entry according to the chosen mode.
 *  - display: use the display faces (headings)
 *  - inline:  in "both" mode, keep both scripts on one line (buttons, chips)
 */
export function T({ t, display = false, inline = false, className = '', enClassName = '', as: Tag = 'span' }) {
  const { mode } = useLang()
  const mrFont = display ? 'font-devaDisplay' : 'font-deva'
  const enFont = display ? 'font-display' : ''
  const mr = (
    <span lang="mr" className={mrFont}>
      {t.mr}
    </span>
  )
  const en = (
    <span lang="en" className={enFont}>
      {t.en}
    </span>
  )

  if (mode === 'mr') return <Tag className={className}>{mr}</Tag>
  if (mode === 'en' || !t.en || t.en === t.mr) return <Tag className={className}>{t.en ? en : mr}</Tag>

  if (inline)
    return (
      <Tag className={className}>
        {mr}
        <span lang="en" className={`ml-1.5 opacity-70 ${enFont} text-[0.86em] ${enClassName}`}>
          · {t.en}
        </span>
      </Tag>
    )
  return (
    <Tag className={className}>
      <span lang="mr" className={`block ${mrFont}`}>
        {t.mr}
      </span>
      <span lang="en" className={`mt-1 block text-[0.78em] opacity-75 ${enFont} ${enClassName}`}>
        {t.en}
      </span>
    </Tag>
  )
}
