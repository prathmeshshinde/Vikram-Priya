import { CalendarHeart, Clock, MapPin } from 'lucide-react'
import { LeafSprig, Ornament } from './Botanicals'
import { Reveal } from './ui'
import { T } from '../lib/i18n'
import { S } from '../content/wedding'

const facts = [
  { icon: CalendarHeart, t: S.dateLong },
  // one event per line (rendered with whitespace-pre-line below)
  { icon: Clock, t: { mr: 'हळदी: दुपारी १२ ते १\nशुभविवाह: दुपारी ३:१० वा.', en: 'Haldi 12:00–1:00 PM\nWedding 3:10 PM' } },
  { icon: MapPin, t: S.venueName },
]

export default function InviteNote() {
  return (
    <section id="invite" className="section text-center">
      <Reveal className="card relative overflow-hidden px-6 py-10">
        <LeafSprig className="absolute -left-6 -top-2 w-32 rotate-12 text-sage-300/60" />
        <LeafSprig className="absolute -bottom-2 -right-6 w-32 rotate-[192deg] text-sage-300/60" />
        <T t={S.title} display as="p" className="text-[22px] text-gold-deep" />
        <Ornament className="my-4" />
        <T t={S.inviteBody} as="p" className="mx-auto max-w-[34ch] text-[17px] leading-relaxed text-ink [text-wrap:pretty]" enClassName="text-[15px] italic" />

        <ul className="mx-auto mt-8 grid max-w-[340px] gap-3 text-left">
          {facts.map(({ icon: Icon, t }, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl bg-parchment-200/70 px-4 py-3">
              <Icon size={18} className="mt-1 shrink-0 text-sage-600" strokeWidth={1.6} />
              <T t={t} className="whitespace-pre-line text-[15px] leading-snug text-ink" enClassName="text-[13px]" />
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <T t={S.hostsLabel} className="text-[13px] text-ink-soft" />
          <T t={S.hosts} display as="p" className="mt-1 text-[22px] text-sage-700" enClassName="text-[0.8em]" />
        </div>
      </Reveal>
    </section>
  )
}
