import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { GardenScene, Ornament, SideDrape, Valance } from './Botanicals'
import { T, useLang } from '../lib/i18n'
import { S } from '../content/wedding'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

function Name({ prefix, name }) {
  const { mode } = useLang()
  return (
    <motion.div variants={item} className="flex flex-col items-center">
      {mode !== 'en' && (
        <span lang="mr" className={`font-devaDisplay text-ink ${mode === 'mr' ? 'text-[40px] leading-tight' : 'text-[22px]'}`}>
          <span className="mr-1.5 text-[0.62em] text-gold-deep">{prefix.mr}</span>
          {name.mr}
        </span>
      )}
      {mode !== 'mr' && (
        <span lang="en" className={`font-script text-sage-700 ${mode === 'both' ? '-mt-1 text-[52px]' : 'text-[60px]'} leading-[1.05]`}>
          {name.en}
        </span>
      )}
    </motion.div>
  )
}

export default function Hero({ revealed }) {
  const reduce = useReducedMotion()
  const sway = reduce ? undefined : { rotate: [0, 0.8, 0, -0.4, 0] }

  return (
    <section className="paper relative flex min-h-[100svh] flex-col overflow-hidden" id="top">
      {/* drapes */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-10 h-[82%] w-[17%] max-w-[120px] origin-top-left"
        animate={sway}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SideDrape className="h-full w-full" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-0 top-0 z-10 h-[82%] w-[17%] max-w-[120px] origin-top-right"
        animate={reduce ? undefined : { rotate: [0, -0.8, 0, 0.4, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SideDrape right className="h-full w-full" />
      </motion.div>
      <Valance className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[72px] w-full" />

      <motion.div
        variants={container}
        initial="hidden"
        animate={revealed ? 'show' : 'hidden'}
        className="relative z-0 mx-auto flex w-full max-w-[560px] flex-1 flex-col items-center px-[19%] pt-[92px] text-center sm:px-24"
      >
        <motion.div variants={item}>
          <T t={S.invocation} display className="text-[15px] text-sage-600" />
        </motion.div>
        <motion.div variants={item} className="mt-3">
          <span className="shimmer-text font-devaDisplay text-[34px] leading-none">॥ शुभविवाह ॥</span>
        </motion.div>
        <motion.div variants={item} className="mt-3">
          <Ornament />
        </motion.div>
        <motion.div variants={item} className="mt-2">
          <T t={S.gettingMarried} display className="text-[18px] italic text-ink-soft" />
        </motion.div>

        <div className="mt-4 flex flex-col items-center gap-1">
          <Name prefix={S.groomPrefix} name={S.groom} />
          <motion.span variants={item} className="font-display text-[26px] italic text-gold-deep">
            <T t={S.and} inline />
          </motion.span>
          <Name prefix={S.bridePrefix} name={S.bride} />
        </div>

        <motion.div variants={item} className="mt-4">
          <T t={S.dateLong} display className="text-[17px] font-medium text-sage-700" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={revealed ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-0 -mt-6 w-full"
      >
        <GardenScene className="mx-auto block w-full max-w-[640px]" />
        <a
          href="#invite"
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center text-[12px] text-sage-700"
          aria-label="Scroll to the invitation"
        >
          <T t={S.scrollHint} inline />
          <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown size={18} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}
