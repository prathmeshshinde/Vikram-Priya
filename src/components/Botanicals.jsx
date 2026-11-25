import { useId } from 'react'

// Hand-built SVG botanicals: leaves, roses, the garden-court scene,
// the drapes and the scalloped emblem. Pure SVG so they stay crisp
// on every screen and need no image files.

const uid = (id) => id.replace(/:/g, '')

export function LeafSprig({ className = '', color = 'currentColor', flip = false }) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden>
      <path d="M4 52 C 30 40, 70 26, 116 8" stroke={color} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {[18, 36, 54, 72, 90].map((x, i) => {
        const y = 52 - x * 0.38
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 0 C 4 -10, 12 -14, 18 -14 C 16 -6, 8 -1, 0 0Z" fill={color} opacity={0.85 - i * 0.05} />
            <path d="M0 0 C 6 6, 14 9, 20 8 C 16 2, 8 -1, 0 0Z" fill={color} opacity={0.7 - i * 0.05} />
          </g>
        )
      })}
      <path d="M116 8 C 108 2, 100 4, 98 10 C 104 13, 112 12, 116 8Z" fill={color} />
    </svg>
  )
}

export function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold" />
      <svg width="22" height="14" viewBox="0 0 22 14">
        <path d="M11 13 C 6 9, 1 7, 1 4 C 1 1.5, 3 0.5, 5 0.5 C 7.5 0.5, 9.5 2, 11 4 C 12.5 2, 14.5 0.5, 17 0.5 C 19 0.5, 21 1.5, 21 4 C 21 7, 16 9, 11 13Z" fill="currentColor" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold" />
    </div>
  )
}

/** Embossed leaf texture for the olive doors */
export function LeafPattern({ className = '' }) {
  const id = uid(useId())
  return (
    <svg className={className} aria-hidden width="100%" height="100%">
      <defs>
        <pattern id={`lp${id}`} width="150" height="170" patternUnits="userSpaceOnUse">
          {[
            [20, 30, -30],
            [95, 70, 25],
            [35, 120, 10],
            [120, 150, -40],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(1.35)`}>
              {/* shadow then highlight → embossed */}
              <g transform="translate(1.4 1.6)" fill="rgba(20,28,16,.26)" stroke="rgba(20,28,16,.26)">
                <SprigShape />
              </g>
              <g fill="rgba(235,240,220,.13)" stroke="rgba(235,240,220,.13)">
                <SprigShape />
              </g>
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#lp${id})`} />
    </svg>
  )
}
function SprigShape() {
  return (
    <>
      <path d="M0 0 C 10 -14, 26 -30, 48 -40" strokeWidth="1.4" fill="none" />
      <path stroke="none" d="M12 -12 C 10 -24, 16 -32, 24 -36 C 24 -26, 20 -18, 12 -12Z" />
      <path stroke="none" d="M12 -12 C 22 -12, 30 -8, 34 0 C 24 2, 16 -4, 12 -12Z" />
      <path stroke="none" d="M28 -26 C 28 -38, 34 -44, 42 -48 C 42 -38, 36 -30, 28 -26Z" />
      <path stroke="none" d="M28 -26 C 38 -28, 46 -24, 50 -16 C 40 -14, 32 -18, 28 -26Z" />
    </>
  )
}

/** The scalloped cream + gold medallion on the closed doors */
export function Emblem({ className = '' }) {
  const id = uid(useId())
  const N = 26
  const R = 86
  const bump = 7
  let d = ''
  for (let i = 0; i <= N; i++) {
    const a0 = (i / N) * Math.PI * 2
    const a1 = ((i + 0.5) / N) * Math.PI * 2
    const x0 = 100 + R * Math.cos(a0)
    const y0 = 100 + R * Math.sin(a0)
    const cx = 100 + (R + bump * 2) * Math.cos(a1)
    const cy = 100 + (R + bump * 2) * Math.sin(a1)
    const a2 = ((i + 1) / N) * Math.PI * 2
    const x2 = 100 + R * Math.cos(a2)
    const y2 = 100 + R * Math.sin(a2)
    if (i === 0) d += `M${x0.toFixed(2)} ${y0.toFixed(2)} `
    if (i < N) d += `Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)} `
  }
  d += 'Z'
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id={`eg${id}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#FFFBF2" />
          <stop offset=".65" stopColor="#F3E9D6" />
          <stop offset="1" stopColor="#E3D2B4" />
        </radialGradient>
        <linearGradient id={`gg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9D6B1" />
          <stop offset=".5" stopColor="#B8945E" />
          <stop offset="1" stopColor="#E2CDA8" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#eg${id})`} stroke={`url(#gg${id})`} strokeWidth="2.2" />
      <circle cx="100" cy="100" r="74" fill="none" stroke={`url(#gg${id})`} strokeWidth="1.2" />
      <circle cx="100" cy="100" r="70" fill="none" stroke={`url(#gg${id})`} strokeWidth=".6" strokeDasharray="1 3" />
      {/* little laurel at the top and bottom */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(100 ${s < 0 ? 33 : 167}) scale(.8 ${s < 0 ? 0.8 : -0.8})`} fill="#7C8B70">
          {[-1, 1].map((k) => (
            <g key={k} transform={`scale(${k} 1)`}>
              <path d="M2 0 C 8 -6, 16 -6, 22 -2 C 16 2, 8 2, 2 0Z" />
              <path d="M12 2 C 18 -2, 26 0, 30 4 C 24 7, 16 6, 12 2Z" opacity=".75" />
            </g>
          ))}
          <circle r="2.2" fill="#C8A97E" />
        </g>
      ))}
    </svg>
  )
}

/** Small rose head used in the garden + gallery */
function RoseDefs({ id }) {
  return (
    <defs>
      <symbol id={`rose${id}`} viewBox="-14 -14 28 28" overflow="visible">
        <circle r="12" />
        <circle r="12" fill="none" stroke="rgba(80,50,40,.12)" strokeWidth="1" />
        <path
          d="M0 -1 C 3 -3, 5 0, 3 3 C 0 6, -5 4, -6 0 C -7 -5, -2 -8, 3 -8 C 8 -8, 10 -3, 9 2 C 8 7, 3 10, -2 9"
          fill="none"
          stroke="rgba(80,50,40,.28)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M-9 -4 C -8 -9, -3 -11, 2 -11" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" strokeLinecap="round" />
      </symbol>
      <symbol id={`leaf${id}`} viewBox="0 -8 26 16" overflow="visible">
        <path d="M0 0 C 6 -7, 18 -7, 26 0 C 18 7, 6 7, 0 0Z" />
        <path d="M2 0 H22" stroke="rgba(255,255,255,.25)" strokeWidth=".8" />
      </symbol>
    </defs>
  )
}

function RoseCluster({ id, x, y, s = 1, flip = false }) {
  const roses = [
    [0, 0, 1.25, '#F4E9DA'],
    [-24, 8, 1, '#E9C9BD'],
    [22, 10, 1.05, '#E6D8C3'],
    [-6, 22, 0.9, '#FBF6EE'],
    [14, -16, 0.8, '#E9C9BD'],
    [-26, -12, 0.75, '#F4E9DA'],
  ]
  const leaves = [
    [-36, 4, 200],
    [30, 22, 20],
    [6, 30, 80],
    [-30, 24, 140],
    [30, -6, -20],
    [-12, -24, 240],
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {leaves.map(([lx, ly, r], i) => (
        <use key={i} href={`#leaf${id}`} x={lx} y={ly - 8} width="26" height="16" transform={`rotate(${r} ${lx} ${ly})`} fill={i % 2 ? '#5F6E56' : '#7C8B70'} />
      ))}
      {roses.map(([rx, ry, rs, c], i) => (
        <use key={i} href={`#rose${id}`} x={rx - 14 * rs} y={ry - 14 * rs} width={28 * rs} height={28 * rs} fill={c} />
      ))}
    </g>
  )
}

function Cypress({ x, y, h = 130 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(63,77,56,.18)" />
      <path d={`M-12 0 h24 l-3 -18 h-18z`} fill="#D9C7A6" />
      <path d={`M-12 0 h24 l-1 -4 h-22z`} fill="#C8A97E" />
      <path d={`M0 ${-h} C 16 ${-h * 0.7}, 18 ${-h * 0.35}, 12 -18 H-12 C -18 ${-h * 0.35}, -16 ${-h * 0.7}, 0 ${-h}Z`} fill="#4E5D46" />
      <path d={`M0 ${-h} C 16 ${-h * 0.7}, 18 ${-h * 0.35}, 12 -18 H2 C 6 ${-h * 0.4}, 6 ${-h * 0.7}, 0 ${-h}Z`} fill="#3F4D38" />
      {[0.25, 0.45, 0.65, 0.82].map((t, i) => (
        <path key={i} d={`M${-8 + i} ${-h * t} q 6 -4 12 0`} stroke="rgba(214,224,200,.35)" fill="none" strokeWidth="1.2" />
      ))}
    </g>
  )
}

/** Garden court with arches, fountain, topiaries and roses — the hero picture */
export function GardenScene({ className = '' }) {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustrated palace garden with a fountain and roses">
      <RoseDefs id={id} />
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7F2E8" stopOpacity="0" />
          <stop offset=".45" stopColor="#F3EBDD" />
          <stop offset="1" stopColor="#EDE3D1" />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE0D9" />
          <stop offset="1" stopColor="#A9C3BA" />
        </linearGradient>
        <linearGradient id={`stone${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF6EE" />
          <stop offset="1" stopColor="#E3D5BD" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill={`url(#sky${id})`} />

      {/* palace arcade */}
      <g opacity=".9">
        <rect x="40" y="70" width="320" height="120" fill="#EFE5D3" />
        <rect x="34" y="62" width="332" height="10" fill="#E6D8C3" />
        <rect x="34" y="58" width="332" height="4" fill="#D9C7A6" />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 52 + i * 62
          return (
            <g key={i}>
              <path d={`M${x} 190 V110 a25 25 0 0 1 50 0 V190Z`} fill="#E3D6BF" />
              <path d={`M${x + 4} 190 V112 a21 21 0 0 1 42 0 V190Z`} fill="#D8CBB1" opacity=".55" />
              <rect x={x - 6} y="80" width="6" height="110" fill="#F6EFE2" />
            </g>
          )
        })}
        <rect x="354" y="80" width="6" height="110" fill="#F6EFE2" />
      </g>

      {/* balustrade */}
      <g>
        <rect x="20" y="178" width="360" height="6" fill="url(#stone${id})" />
        {Array.from({ length: 30 }).map((_, i) => (
          <path key={i} d={`M${26 + i * 12} 184 q -3 8 0 14 q 3 6 0 10 h6 q -3 -4 0 -10 q 3 -6 0 -14z`} fill="#EDE2CF" stroke="#D7C6A8" strokeWidth=".5" />
        ))}
        <rect x="20" y="206" width="360" height="5" fill="#E6D8C3" />
      </g>

      {/* lawn + path */}
      <path d="M0 210 H400 V300 H0Z" fill="#E9E1CF" />
      <path d="M150 300 L185 212 H215 L250 300Z" fill="#F3ECDF" />
      <ellipse cx="200" cy="262" rx="120" ry="20" fill="#DCD3BE" opacity=".6" />

      <Cypress x={46} y={240} h={150} />
      <Cypress x={354} y={240} h={150} />
      <Cypress x={98} y={226} h={104} />
      <Cypress x={302} y={226} h={104} />

      {/* fountain */}
      <g>
        <ellipse cx="200" cy="262" rx="88" ry="20" fill="url(#stone${id})" stroke="#C8A97E" strokeWidth="1.2" />
        <ellipse cx="200" cy="258" rx="78" ry="14" fill={`url(#water${id})`} />
        <path d="M150 258 q 12 -4 24 0 t 24 0 t 24 0 t 24 0" stroke="rgba(255,255,255,.6)" fill="none" strokeWidth="1.2" />
        <path d="M192 256 V214 h16 V256Z" fill="url(#stone${id})" />
        <ellipse cx="200" cy="214" rx="32" ry="8" fill="url(#stone${id})" stroke="#C8A97E" strokeWidth="1" />
        <ellipse cx="200" cy="212" rx="26" ry="5" fill={`url(#water${id})`} />
        <path d="M196 212 V190 h8 V212Z" fill="#EFE4D1" />
        <circle cx="200" cy="186" r="6" fill="#F6EFE2" stroke="#C8A97E" strokeWidth=".8" />
        {/* water arcs */}
        <g stroke="#BFD4CC" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".9">
          <path d="M200 182 C 190 168, 176 176, 172 210" />
          <path d="M200 182 C 210 168, 224 176, 228 210" />
          <path d="M200 182 C 196 164, 186 168, 182 210" opacity=".6" />
          <path d="M200 182 C 204 164, 214 168, 218 210" opacity=".6" />
        </g>
      </g>

      <RoseCluster id={id} x={40} y={270} s={1.25} />
      <RoseCluster id={id} x={360} y={270} s={1.25} flip />
      <RoseCluster id={id} x={120} y={286} s={0.85} />
      <RoseCluster id={id} x={282} y={286} s={0.85} flip />
    </svg>
  )
}

/** Fabric gradient used by the drapes */
function FabricGradient({ id, vertical = false }) {
  const stops = [
    ['0', '#E9DECB'],
    ['.12', '#FBF6EE'],
    ['.22', '#E2D4BD'],
    ['.36', '#F8F1E5'],
    ['.48', '#DFD0B7'],
    ['.62', '#F7EFE2'],
    ['.76', '#E4D7C1'],
    ['.9', '#FAF4EA'],
    ['1', '#E0D2BA'],
  ]
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? '0' : '1'} y2={vertical ? '1' : '0'}>
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  )
}

/** Swagged valance with pearl strings and tassels */
export function Valance({ className = '' }) {
  const id = uid(useId())
  const n = 5
  const w = 400 / n
  const swags = Array.from({ length: n }, (_, i) => i * w)
  const pearls = []
  swags.forEach((x0) => {
    for (let k = 1; k < 14; k++) {
      const t = k / 14
      const px = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + w / 2) + t ** 2 * (x0 + w)
      const py = (1 - t) ** 2 * 26 + 2 * (1 - t) * t * 78 + t ** 2 * 26
      pearls.push([px, py])
    }
  })
  return (
    <svg viewBox="0 0 400 80" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <FabricGradient id={`vf${id}`} vertical />
        <filter id={`vs${id}`} x="-5%" y="-20%" width="110%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#6b5a3e" floodOpacity=".22" />
        </filter>
      </defs>
      <rect width="400" height="22" fill="#E6D8C3" />
      <g filter={`url(#vs${id})`}>
        {swags.map((x0) => (
          <g key={x0}>
            <path d={`M${x0} 0 H${x0 + w} V26 Q${x0 + w / 2} 78 ${x0} 26Z`} fill={`url(#vf${id})`} />
            {[0.35, 0.55, 0.75].map((f) => (
              <path key={f} d={`M${x0 + 4} ${18 + f * 6} Q${x0 + w / 2} ${18 + f * 56} ${x0 + w - 4} ${18 + f * 6}`} stroke="rgba(166,134,80,.22)" fill="none" strokeWidth=".8" />
            ))}
          </g>
        ))}
      </g>
      {pearls.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#FFFDF8" stroke="#D9C7A6" strokeWidth=".4" />
      ))}
      {swags.slice(1).map((x) => (
        <g key={x} transform={`translate(${x} 26)`}>
          <circle r="3" fill="#C8A97E" />
          <path d="M-2.5 2 h5 l1.5 14 h-8z" fill="#C8A97E" />
          <path d="M-1 4 v11 M1 4 v11" stroke="#A68650" strokeWidth=".6" />
        </g>
      ))}
    </svg>
  )
}

/** Tied-back side drape (left). Mirror with `right`. */
export function SideDrape({ right = false, className = '' }) {
  const id = uid(useId())
  return (
    <svg viewBox="0 0 100 600" preserveAspectRatio="none" className={className} style={right ? { transform: 'scaleX(-1)' } : undefined} aria-hidden>
      <defs>
        <FabricGradient id={`sd${id}`} />
        <filter id={`ss${id}`} x="-20%" y="0" width="140%" height="100%">
          <feDropShadow dx="3" dy="0" stdDeviation="3" floodColor="#6b5a3e" floodOpacity=".25" />
        </filter>
      </defs>
      <path
        filter={`url(#ss${id})`}
        d="M0 0 H96 C 78 110, 42 220, 34 300 C 30 340, 52 440, 88 600 H0Z"
        fill={`url(#sd${id})`}
      />
      {[18, 38, 58].map((x, i) => (
        <path key={x} d={`M${x} 0 C ${x - 4 - i * 4} 140, ${18 + i * 4} 240, ${14 + i * 5} 300 C ${12 + i * 6} 360, ${x - 6} 460, ${x + 8 + i * 6} 600`} stroke="rgba(166,134,80,.18)" strokeWidth="1" fill="none" />
      ))}
      {/* tieback */}
      <path d="M0 292 C 14 286, 30 286, 40 292 L 40 306 C 30 300, 14 300, 0 306Z" fill="#C8A97E" />
      <circle cx="40" cy="299" r="5" fill="#E2CDA8" stroke="#A68650" strokeWidth=".8" />
      <path d="M38 304 L 36 330 M42 304 L 44 330" stroke="#C8A97E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
