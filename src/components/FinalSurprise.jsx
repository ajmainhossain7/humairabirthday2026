import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, RotateCcw, Sparkles } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  ButterflySticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'

const floatingHearts = [
  { left: '10%', delay: 0, dur: 4.5, size: 'h-6 w-6' },
  { left: '24%', delay: 0.8, dur: 5.2, size: 'h-8 w-8' },
  { left: '42%', delay: 0.3, dur: 4.9, size: 'h-5 w-5' },
  { left: '60%', delay: 1.1, dur: 5.4, size: 'h-7 w-7' },
  { left: '76%', delay: 0.5, dur: 4.6, size: 'h-6 w-6' },
  { left: '89%', delay: 1.4, dur: 5.1, size: 'h-8 w-8' },
]

export default function FinalSurprise({ onReveal }) {
  const [revealed, setRevealed] = useState(false)

  const handleReveal = () => {
    setRevealed(true)
    if (onReveal) onReveal()
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      id="final-surprise"
      className="relative mx-auto w-full max-w-4xl overflow-hidden px-5 pb-28 pt-16 sm:px-8 sm:pb-32 sm:pt-20"
    >
      {/* Floating celebration hearts rising softly once revealed */}
      <AnimatePresence>
        {revealed && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {floatingHearts.map((h, i) => (
              <motion.div
                key={i}
                initial={{ y: 260, opacity: 0, scale: 0.7 }}
                animate={{ y: -220, opacity: [0, 0.9, 0.9, 0], scale: [0.7, 1.05, 1] }}
                transition={{
                  duration: h.dur,
                  delay: h.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ left: h.left }}
                className="absolute bottom-0"
              >
                <HeartDoodle className={h.size} fill={i % 2 === 0 ? '#FF9EBC' : '#E6D9FF'} />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="final-teaser"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              exit={{ opacity: 0, scale: 0.94, y: -16 }}
              transition={{ duration: 0.55 }}
              className="paper-texture relative flex flex-col items-center rounded-[2rem] border-2 border-white px-6 py-12 shadow-[0_24px_55px_-20px_rgba(184,77,112,0.3)] sm:px-12 sm:py-16"
            >
              <div
                className="washi-tape absolute -top-4 left-1/2 h-8 w-36 -translate-x-1/2 rotate-2 rounded-sm bg-[#D9EDFF]/90"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute -left-3 -top-3 animate-float-slow">
                <ButterflySticker className="h-12 w-12" />
              </div>
              <div className="pointer-events-none absolute -bottom-4 -right-3 animate-sway-gentle">
                <FlowerSticker className="h-12 w-12" />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F6] px-4 py-1 font-playful text-xs font-medium text-[#A95370]">
                <Heart className="h-3.5 w-3.5 fill-[#F4A6B8] text-[#F4A6B8]" />
                Final Page
              </span>

              <h2 className="mt-4 font-script text-3xl text-[#B84D70] sm:text-5xl">
                {birthdayContent.finalSurprise.teaserHeading}
              </h2>

              <p className="mx-auto mt-3 max-w-md font-hand text-2xl leading-snug text-[#7D5264] sm:text-[1.7rem]">
                {birthdayContent.finalSurprise.teaserSubtitle}
              </p>

              <motion.button
                type="button"
                onClick={handleReveal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="soft-btn-shadow mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF9EBC] via-[#F4A6B8] to-[#D8B4F8] px-7 py-4 font-playful text-base font-semibold text-white sm:px-9 sm:text-lg"
              >
                <Sparkles className="h-5 w-5" />
                <span>{birthdayContent.finalSurprise.buttonText} 💗</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="final-revealed"
              initial={{ opacity: 0, scale: 0.88, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Layered rotated backing papers */}
              <div
                className="absolute inset-1 -rotate-2 rounded-[2.25rem] bg-[#FFD6E7]/70"
                aria-hidden="true"
              />
              <div
                className="absolute inset-1 rotate-2 rounded-[2.25rem] bg-[#E6D9FF]/70"
                aria-hidden="true"
              />

              <div className="paper-texture relative flex flex-col items-center rounded-[2.25rem] border-2 border-white px-6 py-12 shadow-[0_26px_65px_-20px_rgba(184,77,112,0.38)] sm:px-12 sm:py-16">
                {/* Top bow */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                  <BowSticker className="h-14 w-20 drop-shadow-sm" color="#F48FB1" stroke="#B85374" />
                </div>

                {/* Corner sparkles */}
                <SparkleDoodle className="absolute left-5 top-6 h-6 w-6 animate-twinkle" fill="#F2B84B" />
                <SparkleDoodle className="absolute right-5 top-6 h-6 w-6 animate-twinkle" fill="#C8A9F4" />
                <StarDoodle className="pointer-events-none absolute -bottom-4 left-6 h-9 w-9 animate-float-slow" />
                <FlowerSticker className="pointer-events-none absolute -bottom-5 right-5 h-12 w-12 animate-sway-gentle" />

                <h2 className="mt-2 font-script text-3xl leading-tight text-[#B84D70] sm:text-5xl">
                  {birthdayContent.finalSurprise.revealHeading}
                </h2>

                <div className="my-5 flex items-center gap-2">
                  <span className="h-0.5 w-10 rounded-full bg-[#F4A6B8]/70" />
                  <Heart className="h-5 w-5 fill-[#F07C9C] text-[#F07C9C]" />
                  <span className="h-0.5 w-10 rounded-full bg-[#F4A6B8]/70" />
                </div>

                <div className="space-y-4 font-body text-base font-medium leading-relaxed text-[#5C3D4A] sm:text-lg">
                  {birthdayContent.finalSurprise.paragraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + idx * 0.14, duration: 0.5 }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                {/* Final handwritten signature */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.85, duration: 0.5 }}
                  className="mt-8 rounded-2xl border-2 border-dashed border-[#F4A6B8] bg-[#FFF4F8] px-6 py-4"
                >
                  <p className="font-hand text-3xl font-bold text-[#A83E63] sm:text-4xl">
                    {birthdayContent.finalSurprise.signature}
                  </p>
                  <p className="mt-1 font-playful text-xs text-[#A37486]">
                    {birthdayContent.birthdayDate} • Always wishing you the brightest smile
                  </p>
                </motion.div>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-[#E6D9FF]/90 px-5 py-2.5 font-playful text-sm font-medium text-[#6B44A5] shadow-sm transition hover:bg-[#DAC7FF]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{birthdayContent.finalSurprise.replayButton}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tiny scrapbook footer */}
      <footer className="mt-16 text-center font-hand text-xl text-[#A97B8D]">
        A little birthday world crafted for {birthdayContent.herName} 🎀
      </footer>
    </section>
  )
}
