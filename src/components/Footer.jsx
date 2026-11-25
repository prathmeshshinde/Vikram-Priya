import { motion, useReducedMotion } from 'framer-motion'
import { Emblem, LeafPattern } from './Botanicals'
import { Reveal } from './ui'
import { T } from '../lib/i18n'
import { S } from '../content/wedding'

export default function Footer() {
  const reduce = useReducedMotion()
  return (
    <footer className="relative mt-6 overflow-hidden bg-sage-700 px-6 pb-36 pt-16 text-center text-parchment">
      <LeafPattern className="absolute inset-0 opacity-70" />
      <div className="shimmer-gold absolute inset-x-0 top-0 h-[3px]" />
      <Reveal className="relative mx-auto flex max-w-[420px] flex-col items-center">
        <motion.div
          className="relative grid h-36 w-36 place-items-center"
          animate={reduce ? undefined : { rotate: [0, 2, 0, -2, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Emblem className="absolute inset-0 h-full w-full drop-shadow-xl" />
          <span className="relative font-script text-[34px] text-sage-700">V · P</span>
        </motion.div>
        <T t={S.footerLine} display as="p" className="mt-6 text-[22px] leading-snug" enClassName="text-[0.75em] text-champagne" />
        <div className="mt-6">
          <T t={S.hostsLabel} className="text-[13px] text-champagne/80" />
          <T t={S.hosts} display as="p" className="mt-1 text-[22px] text-gold-light" enClassName="text-[0.8em]" />
        </div>
        <p className="mt-8 font-devaDisplay text-[15px] text-champagne/80">॥ शुभं भवतु ॥</p>
      </Reveal>
    </footer>
  )
}
