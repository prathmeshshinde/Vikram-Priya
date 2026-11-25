import { motion } from 'framer-motion'
import { Ornament } from './Botanicals'
import { T } from '../lib/i18n'

// amount: "some" → the reveal fires as soon as any part is visible,
// so sections never stay invisible on short screens.
export function Reveal({ children, className = '', delay = 0, y = 24, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionTitle({ icon: Icon, title, sub }) {
  return (
    <Reveal className="mb-8 flex flex-col items-center text-center">
      {Icon && (
        <span className="mb-3 grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-sage-600">
          <Icon size={20} strokeWidth={1.5} />
        </span>
      )}
      <T t={title} display as="h2" className="text-[34px] leading-[1.1] text-ink [text-wrap:balance]" enClassName="text-[0.7em]" />
      <Ornament className="mt-3" />
      {sub && <T t={sub} className="mt-3 text-[15px] text-ink-soft" />}
    </Reveal>
  )
}
