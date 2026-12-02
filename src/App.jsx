import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CurtainIntro from './components/CurtainIntro'
import Hero from './components/Hero'
import InviteNote from './components/InviteNote'
import ScratchDateCard from './components/ScratchDateCard'
import CountdownTimeline from './components/CountdownTimeline'
import VenueExplorer from './components/VenueExplorer'
import Gallery from './components/Gallery'
import BlessingsCard from './components/BlessingsCard'
import Footer from './components/Footer'
import FloatingLeaves from './components/FloatingLeaves'
import LanguageBar from './components/LanguageBar'
import MusicButton from './components/MusicButton'
import { LangProvider } from './lib/i18n'
import { MusicProvider } from './lib/music'
import { ToastProvider } from './lib/toast'

export default function App() {
  // intro: 'closed' → 'opening' → 'done'
  const [intro, setIntro] = useState('closed')

  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <MusicProvider>
          <ToastProvider>
            <main className="paper relative min-h-screen">
              <Hero revealed={intro !== 'closed'} />
              <InviteNote />
              <ScratchDateCard />
              <CountdownTimeline />
              <VenueExplorer />
              <Gallery />
              <BlessingsCard />
              <Footer />
            </main>
            {intro === 'done' && <FloatingLeaves />}
            {intro !== 'done' && <CurtainIntro onOpen={() => setIntro('opening')} onDone={() => setIntro('done')} />}
            <LanguageBar />
            {intro === 'done' && <MusicButton />}
          </ToastProvider>
        </MusicProvider>
      </LangProvider>
    </MotionConfig>
  )
}
