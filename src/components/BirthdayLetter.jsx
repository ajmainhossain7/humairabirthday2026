import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MailOpen, RotateCcw, Sparkles } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import { BowSticker, FlowerSticker, HeartDoodle } from './FloatingDecorations'

export default function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false)
  const [charCount, setCharCount] = useState(0)

  const fullText = useMemo(() => {
    const { salutation, body, signOff } = birthdayContent.letter
    return [salutation, ...body, `${signOff}\n${birthdayContent.yourName} ❤️`].join('\n\n')
  }, [])

  const isDone = charCount >= fullText.length

  useEffect(() => {
    if (!isOpen) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setCharCount(fullText.length)
      return
    }

    if (charCount >= fullText.length) return

    const delay = setTimeout(() => {
      // Type 2-3 characters per tick for smooth natural rhythm
      const step = fullText[charCount] === '\n' ? 1 : 2
      setCharCount((prev) => Math.min(fullText.length, prev + step))
    }, 24)

    return () => clearTimeout(delay)
  }, [isOpen, charCount, fullText])

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true)
      setCharCount(0)
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setCharCount(0)
  }

  const handleReplay = () => {
    setCharCount(0)
  }

  const handleShowAll = () => {
    setCharCount(fullText.length)
  }

  const typedText = fullText.slice(0, charCount)

  return (
    <section id="letter" className="relative mx-auto w-full max-w-3xl px-5 py-20 sm:px-8 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="mb-12 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBB4F8]/60 bg-white/85 px-4 py-1 font-playful text-xs font-medium text-[#7C55B5] shadow-sm">
          <MailOpen className="h-3.5 w-3.5" />
          A Handwritten Note
        </span>
        <h2 className="mt-3 font-script text-3xl text-[#B84D70] sm:text-5xl">
          {birthdayContent.letter.promptHeading} 💌
        </h2>
        <p className="mt-3 font-body text-sm text-[#7D5767] sm:text-base">
          {isOpen
            ? 'Read slowly, every single word is meant for you.'
            : birthdayContent.letter.tapHint}
        </p>
      </motion.div>

      {/* Interactive Envelope + Sliding Letter */}
      <div className="relative mx-auto flex w-full max-w-xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="sealed-envelope"
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.95 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Open birthday love letter envelope"
              className="group relative aspect-[16/10] w-full max-w-[440px] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/60"
            >
              {/* Soft background glow */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#FFD6E7]/60 via-[#E6D9FF]/50 to-[#D9EDFF]/60 blur-xl transition group-hover:opacity-100" />

              {/* Decorative sticker on top corner */}
              <div className="pointer-events-none absolute -right-4 -top-4 z-30 animate-sway-gentle">
                <BowSticker className="h-10 w-16" />
              </div>

              {/* Envelope body */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-[#E7A6BC] bg-gradient-to-b from-[#FFE6F0] to-[#FBD2E2] shadow-[0_18px_40px_-14px_rgba(184,77,112,0.4)]">
                {/* Envelope inside shadow */}
                <div className="absolute inset-0 bg-[#FCEBF2]" />

                {/* Top triangular flap */}
                <div
                  className="absolute inset-x-0 top-0 z-20 h-[56%] origin-top border-b border-[#E39DB4] bg-gradient-to-b from-[#FFD6E7] to-[#F8BBD0] transition-transform duration-500 group-hover:-rotate-x-12"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    boxShadow: '0 6px 14px rgba(184,77,112,0.12)',
                  }}
                />

                {/* Left fold */}
                <div
                  className="absolute inset-y-0 left-0 z-10 w-[56%] bg-gradient-to-r from-[#FFE3EE] to-[#FBC6DA]"
                  style={{ clipPath: 'polygon(0 0, 100% 52%, 0 100%)' }}
                />

                {/* Right fold */}
                <div
                  className="absolute inset-y-0 right-0 z-10 w-[56%] bg-gradient-to-l from-[#FFE3EE] to-[#FBC6DA]"
                  style={{ clipPath: 'polygon(100% 0, 0 52%, 100% 100%)' }}
                />

                {/* Bottom fold */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 h-[54%] bg-gradient-to-t from-[#FFD2E4] to-[#FCE4EE]"
                  style={{ clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)' }}
                />

                {/* Postage stamp top-left */}
                <div className="absolute left-4 top-4 z-30 flex flex-col items-center rounded border-2 border-dashed border-[#DF93AC] bg-white/90 px-2.5 py-1.5 shadow-sm">
                  <HeartDoodle className="h-5 w-5" fill="#FF9EBC" />
                  <span className="font-playful text-[9px] font-semibold uppercase tracking-wider text-[#B35D78]">
                    For You
                  </span>
                </div>

                {/* Heart wax seal in center */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 top-[53%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFD6E7] bg-gradient-to-br from-[#F07C9C] to-[#D45379] shadow-[0_6px_18px_rgba(184,77,112,0.45)] sm:h-[4.5rem] sm:w-[4.5rem]"
                >
                  <Heart className="h-7 w-7 fill-white text-white" />
                </motion.div>

                {/* Cute bottom label */}
                <span className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 rounded-full bg-white/85 px-4 py-1 font-hand text-xl text-[#A94D6C] shadow-sm">
                  Open me! ✨
                </span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 50, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full"
            >
              {/* Washi tape holding the letter */}
              <div
                className="washi-tape absolute -top-4 left-1/2 z-20 h-8 w-36 -translate-x-1/2 rotate-1 rounded-sm bg-[#E6D9FF]/90"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute -left-4 top-8 z-20 hidden animate-float-slow sm:block">
                <FlowerSticker className="h-12 w-12" />
              </div>
              <div className="pointer-events-none absolute -bottom-5 -right-3 z-20 animate-sway-gentle">
                <HeartDoodle className="h-11 w-11" fill="#F8BBD0" />
              </div>

              {/* Lined Paper Sheet */}
              <div className="lined-paper relative rounded-2xl border-2 border-[#F3DCE4] px-6 pb-8 pt-10 shadow-[0_24px_55px_-18px_rgba(92,61,74,0.25)] sm:pl-14 sm:pr-10 sm:pt-12">
                {/* Date stamp top right */}
                <div className="mb-4 flex items-center justify-between gap-2 pl-6 sm:pl-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F6] px-3 py-0.5 font-playful text-xs font-medium text-[#B35D78]">
                    <Sparkles className="h-3 w-3" />
                    Sealed with love
                  </span>
                  <span className="font-hand text-xl text-[#A87588]">
                    {birthdayContent.letter.dateStamp}
                  </span>
                </div>

                {/* Typed Handwritten Letter */}
                <div className="min-h-[340px] whitespace-pre-line pl-6 font-hand text-[1.45rem] leading-[32px] text-[#4E313D] sm:min-h-[380px] sm:pl-0 sm:text-[1.65rem]">
                  {typedText}
                  {!isDone && (
                    <span
                      className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-[#D45379] align-middle"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Letter Actions */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#EABAC9] pt-5 pl-6 sm:pl-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {!isDone ? (
                      <button
                        type="button"
                        onClick={handleShowAll}
                        className="cursor-pointer rounded-full bg-[#FFF0F6] px-4 py-1.5 font-playful text-xs font-medium text-[#A94D6C] transition hover:bg-[#FFD6E7]"
                      >
                        Show full letter
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E6D9FF]/80 px-4 py-1.5 font-playful text-xs font-medium text-[#6C46A5] transition hover:bg-[#E6D9FF]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        {birthdayContent.letter.replayHint}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="cursor-pointer rounded-full border border-[#F4A6B8]/60 bg-white px-4 py-1.5 font-playful text-xs font-medium text-[#9A526B] transition hover:bg-[#FFF2F7]"
                  >
                    {birthdayContent.letter.closeHint}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
