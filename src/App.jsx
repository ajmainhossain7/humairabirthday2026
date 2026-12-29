import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Baby, Cake, Heart, Image, Mail, Smile, Sparkles } from 'lucide-react'
import OpeningScreen from './components/OpeningScreen'
import BirthdayHero from './components/BirthdayHero'
import MemoryGallery from './components/MemoryGallery'
import ChildhoodMemories from './components/ChildhoodMemories'
import WeSection from './components/WeSection'
import BirthdayLetter from './components/BirthdayLetter'
import SpecialThings from './components/SpecialThings'
import BirthdayCake from './components/BirthdayCake'
import MusicPlayer from './components/MusicPlayer'
import FinalSurprise from './components/FinalSurprise'
import { ConfettiBurst, FloatingDecorations } from './components/FloatingDecorations'

const NAV_ITEMS = [
  { id: 'memories', label: 'Memories', icon: Image },
  { id: 'childhood', label: 'Little You', icon: Baby },
  { id: 'we', label: 'We', icon: Smile },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'special', label: 'Special', icon: Heart },
  { id: 'wish', label: 'Cake', icon: Cake },
  { id: 'final-surprise', label: 'Surprise', icon: Sparkles },
]

export default function App() {
  const [opened, setOpened] = useState(false)
  const [confettiKey, setConfettiKey] = useState(0)

  const fireConfetti = () => {
    setConfettiKey((prev) => prev + 1)
  }

  const handleOpenSurprise = () => {
    setOpened(true)
    fireConfetti()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* Global Confetti Canvas */}
      <ConfettiBurst trigger={confettiKey} count={95} />

      {/* Section 01: Opening Surprise Gate */}
      <AnimatePresence>
        {!opened && <OpeningScreen onOpen={handleOpenSurprise} onCelebrate={fireConfetti} />}
      </AnimatePresence>

      {/* Main Scrapbook Experience — revealed smoothly after opening */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="relative min-h-screen"
        >
          {/* Ambient floating doodles */}
          <FloatingDecorations />

          {/* Compact cute sticky navigation pill */}
          <nav
            aria-label="Scrapbook sections"
            className="fixed left-1/2 top-3 z-30 flex -translate-x-1/2 items-center gap-0.5 rounded-full border-2 border-white bg-[#FFFDF9]/88 px-2 py-1.5 shadow-[0_10px_28px_-12px_rgba(184,77,112,0.38)] backdrop-blur-md sm:top-4 sm:gap-1 sm:px-3"
          >
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                aria-label={label}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 font-playful text-[11px] font-medium text-[#8C556A] transition hover:bg-[#FFD6E7]/75 hover:text-[#A83E63] sm:px-3 sm:text-xs"
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>

          {/* Main Content Sections */}
          <main className="relative z-10">
            <BirthdayHero />
            <MemoryGallery />
            <ChildhoodMemories />
            <WeSection />
            <BirthdayLetter />
            <SpecialThings />
            <BirthdayCake onCelebration={fireConfetti} />
            <FinalSurprise onReveal={fireConfetti} />
          </main>
        </motion.div>
      )}

      {/* Section 07: Always-accessible floating music player */}
      <MusicPlayer />
    </div>
  )
}
