import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import { HeartDoodle, SparkleDoodle, StarDoodle } from './FloatingDecorations'

function Strawberry({ className = '' }) {
  return (
    <svg viewBox="0 0 28 32" className={`h-7 w-6 drop-shadow-sm ${className}`} aria-hidden="true">
      {/* Body */}
      <path
        d="M14 30 C7 27, 2 18, 4 11 C5 7, 10 6, 14 7 C18 6, 23 7, 24 11 C26 18, 21 27, 14 30Z"
        fill="#F47292"
        stroke="#C94B6C"
        strokeWidth="1.5"
      />
      {/* Highlight */}
      <ellipse cx="9" cy="14" rx="2" ry="3.5" fill="#FFC4D4" opacity="0.7" transform="rotate(-14 9 14)" />
      {/* Seeds */}
      <circle cx="11" cy="18" r="1" fill="#FFE8A3" />
      <circle cx="17" cy="16" r="1" fill="#FFE8A3" />
      <circle cx="14" cy="23" r="1" fill="#FFE8A3" />
      <circle cx="18" cy="22" r="1" fill="#FFE8A3" />
      <circle cx="10" cy="23" r="1" fill="#FFE8A3" />
      {/* Leaf crown */}
      <path
        d="M14 9 C11 5, 7 6, 6 9 C9 9, 11 9, 14 11 C17 9, 19 9, 22 9 C21 6, 17 5, 14 9Z"
        fill="#82C99A"
        stroke="#4E9467"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M14 7 L14 3" stroke="#4E9467" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

const INITIAL_CANDLES = [true, true, true, true, true]

export default function BirthdayCake({ onCelebration }) {
  const [candlesLit, setCandlesLit] = useState(INITIAL_CANDLES)
  const [showSmoke, setShowSmoke] = useState(false)

  const anyLit = candlesLit.some(Boolean)

  const blowAllCandles = () => {
    if (!anyLit) return
    setCandlesLit([false, false, false, false, false])
    setShowSmoke(true)
    if (onCelebration) onCelebration()
    setTimeout(() => setShowSmoke(false), 1800)
  }

  const toggleSingleCandle = (idx) => {
    setCandlesLit((prev) => {
      const next = [...prev]
      if (!next[idx]) return next
      next[idx] = false
      const stillLit = next.some(Boolean)
      if (!stillLit) {
        setShowSmoke(true)
        if (onCelebration) onCelebration()
        setTimeout(() => setShowSmoke(false), 1800)
      }
      return next
    })
  }

  const relightCandles = () => {
    setCandlesLit(INITIAL_CANDLES)
    setShowSmoke(false)
  }

  const candleColors = [
    'repeating-linear-gradient(-45deg, #FFD6E7 0 6px, #FFFFFF 6px 12px)',
    'repeating-linear-gradient(-45deg, #E6D9FF 0 6px, #FFFFFF 6px 12px)',
    'repeating-linear-gradient(-45deg, #FFE4A8 0 6px, #FFFFFF 6px 12px)',
    'repeating-linear-gradient(-45deg, #D9EDFF 0 6px, #FFFFFF 6px 12px)',
    'repeating-linear-gradient(-45deg, #F8BBD0 0 6px, #FFFFFF 6px 12px)',
  ]

  return (
    <section id="wish" className="relative mx-auto w-full max-w-4xl px-5 py-20 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="paper-texture relative mx-auto flex flex-col items-center rounded-[2.25rem] border-2 border-white px-5 py-12 text-center shadow-[0_24px_55px_-20px_rgba(184,77,112,0.28)] sm:px-12 sm:py-16"
      >
        {/* Decorative top tape */}
        <div
          className="washi-tape absolute -top-4 left-1/2 h-8 w-36 -translate-x-1/2 -rotate-1 rounded-sm bg-[#FFD6E7]/90"
          aria-hidden="true"
        />

        {/* Ambient floating stickers around card */}
        <div className="pointer-events-none absolute -left-3 top-12 hidden animate-twinkle sm:block">
          <StarDoodle className="h-9 w-9" />
        </div>
        <div className="pointer-events-none absolute -right-3 bottom-14 hidden animate-float-slow sm:block">
          <HeartDoodle className="h-10 w-10" fill="#F8BBD0" />
        </div>

        {/* Heading */}
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A6B8]/50 bg-[#FFF2F7] px-4 py-1 font-playful text-xs font-medium text-[#A95370]">
          <Sparkles className="h-3.5 w-3.5" />
          Birthday Wish Time
        </span>
        <h2 className="mt-3 font-script text-3xl text-[#B84D70] sm:text-5xl">
          {birthdayContent.cake.title} ✨
        </h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[#7D5767] sm:text-base">
          {anyLit
            ? birthdayContent.cake.subtitle
            : 'All candles blown out — the universe heard your wish!'}
        </p>

        {/* Interactive Three-Layer Pastel Cake */}
        <div className="relative mt-14 flex w-full max-w-[340px] flex-col items-center select-none sm:max-w-[390px]">
          {/* Warm candlelight aura */}
          <motion.div
            animate={{ opacity: anyLit ? [0.45, 0.7, 0.45] : 0 }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="pointer-events-none absolute -top-10 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-[#FFE8A3]/55 blur-3xl"
            aria-hidden="true"
          />

          {/* 5 Candles */}
          <div className="relative z-20 -mb-1 flex items-end justify-center gap-4 sm:gap-5">
            {candlesLit.map((isLit, i) => {
              const heights = ['h-12', 'h-14', 'h-16', 'h-14', 'h-12']
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleSingleCandle(i)}
                  aria-label={isLit ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
                  className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  {/* Flame */}
                  <div className="relative mb-0.5 h-8 w-5">
                    <AnimatePresence>
                      {isLit && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.2, y: -8, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="absolute bottom-0 left-1/2 h-7 w-4 -translate-x-1/2"
                        >
                          {/* Soft glow */}
                          <div className="animate-flame absolute bottom-0 left-1/2 h-7 w-5 rounded-full bg-[#FFD166]/45 blur-[4px]" />
                          {/* Outer flame */}
                          <div
                            className="animate-flame absolute bottom-0 left-1/2 h-6 w-3.5 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#FF9F43] via-[#FFD166] to-[#FFF6CC]"
                          />
                          {/* Inner bright flame */}
                          <div
                            className="absolute bottom-0.5 left-1/2 h-3 w-1.5 -translate-x-1/2 rounded-full bg-white"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Rising smoke puff when extinguished */}
                    <AnimatePresence>
                      {!isLit && showSmoke && (
                        <motion.div
                          initial={{ opacity: 0.75, y: 8, scale: 0.6 }}
                          animate={{ opacity: 0, y: -32, x: i % 2 === 0 ? -8 : 8, scale: 1.8 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.3, ease: 'easeOut' }}
                          className="pointer-events-none absolute bottom-1 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#D8C6CE]/70 blur-[3px]"
                        />
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Wick */}
                  <div className="h-2 w-[2.5px] rounded-full bg-[#5C3D4A]" />

                  {/* Striped Candle Body */}
                  <div
                    className={`${heights[i]} w-3.5 rounded-t-sm border border-[#D49EB1]/60 shadow-sm transition-transform group-hover:scale-105`}
                    style={{ backgroundImage: candleColors[i] }}
                  />
                </button>
              )
            })}
          </div>

          {/* ── Top Layer (Tier 3) ── */}
          <div className="relative z-10 w-[56%]">
            {/* Strawberries sitting on top edge */}
            <div className="pointer-events-none absolute -top-4 left-3 z-20 -rotate-12">
              <Strawberry />
            </div>
            <div className="pointer-events-none absolute -top-4 right-3 z-20 rotate-12">
              <Strawberry />
            </div>
            <div className="relative h-14 w-full overflow-hidden rounded-t-2xl border-2 border-[#E29EB5] bg-gradient-to-b from-[#FFE6F0] to-[#FFC8DD] shadow-sm">
              {/* Cream frosting drips */}
              <div className="flex w-full justify-between px-0.5">
                {[18, 26, 16, 28, 18, 24, 15].map((h, idx) => (
                  <div
                    key={idx}
                    className="w-6 rounded-b-full bg-[#FFF9F0] shadow-[0_2px_0_rgba(226,158,181,0.35)]"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              {/* Tiny sprinkles */}
              <div className="absolute bottom-2 left-4 h-1.5 w-3 rotate-12 rounded-full bg-[#CBB4F8]" />
              <div className="absolute bottom-3 right-6 h-1.5 w-3 -rotate-12 rounded-full bg-[#FFE194]" />
              <div className="absolute bottom-2.5 left-1/2 h-1.5 w-3 rotate-6 rounded-full bg-[#A9D0FA]" />
            </div>
          </div>

          {/* ── Middle Layer (Tier 2) ── */}
          <div className="relative z-10 -mt-0.5 w-[74%]">
            <div className="pointer-events-none absolute -left-2 -top-3 z-20 -rotate-15">
              <Strawberry className="h-6 w-5" />
            </div>
            <div className="pointer-events-none absolute -right-2 -top-3 z-20 rotate-15">
              <Strawberry className="h-6 w-5" />
            </div>
            <div className="relative h-16 w-full overflow-hidden rounded-t-2xl border-2 border-[#D995AE] bg-gradient-to-b from-[#FFF9F0] to-[#FCE9D8] shadow-sm">
              {/* Pink frosting drips */}
              <div className="flex w-full justify-between">
                {[20, 30, 18, 32, 22, 28, 19, 26].map((h, idx) => (
                  <div
                    key={idx}
                    className="w-7 rounded-b-full bg-[#F8BBD0]"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              {/* Decorative cream pearls along base */}
              <div className="absolute inset-x-0 bottom-0 flex justify-around pb-0.5">
                {Array.from({ length: 11 }).map((_, idx) => (
                  <span key={idx} className="h-2.5 w-2.5 rounded-full border border-[#F0C8D6] bg-[#FFFFFF]" />
                ))}
              </div>
            </div>
          </div>

          {/* ── Bottom Layer (Tier 1) ── */}
          <div className="relative z-10 -mt-0.5 w-[92%]">
            <div className="relative h-20 w-full overflow-hidden rounded-t-2xl border-2 border-[#D98BA8] bg-gradient-to-b from-[#FFD6E7] to-[#F7AFC9] shadow-md">
              {/* Cream frosting drips */}
              <div className="flex w-full justify-between">
                {[24, 34, 20, 32, 22, 36, 20, 30, 22].map((h, idx) => (
                  <div
                    key={idx}
                    className="w-8 rounded-b-full bg-[#FFF9F0] shadow-[0_2px_0_rgba(217,139,168,0.28)]"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
              {/* Middle ribbon stripe */}
              <div className="absolute inset-x-0 bottom-6 h-2.5 bg-[#E6D9FF]/80" />
              {/* Cute strawberry cream pearls */}
              <div className="absolute inset-x-0 bottom-1 flex justify-around">
                {Array.from({ length: 13 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-3 w-3 rounded-full border border-white ${
                      idx % 2 === 0 ? 'bg-[#FFF9F0]' : 'bg-[#FFE194]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Lace Doily Cake Stand Plate */}
          <div className="relative z-0 -mt-1 flex w-full flex-col items-center">
            <div className="h-4 w-[104%] rounded-full border-2 border-[#EBCAD6] bg-gradient-to-b from-white to-[#FBEAF0] shadow-[0_8px_20px_-6px_rgba(92,61,74,0.25)]" />
            <div className="h-5 w-20 rounded-b-xl border-x-2 border-b-2 border-[#EBCAD6] bg-gradient-to-b from-[#FBEAF0] to-[#F5DCE6]" />
            <div className="h-2.5 w-32 rounded-full border border-[#EBCAD6] bg-white shadow-sm" />
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-10 flex flex-col items-center gap-4">
          {anyLit ? (
            <motion.button
              type="button"
              onClick={blowAllCandles}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="soft-btn-shadow inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF9EBC] via-[#F4A6B8] to-[#D8B4F8] px-7 py-3.5 font-playful text-base font-semibold text-white sm:px-8"
            >
              <Wind className="h-5 w-5" />
              <span>{birthdayContent.cake.blowButton} 💨</span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="relative rounded-2xl border-2 border-dashed border-[#F4A6B8] bg-[#FFF4F8] px-6 py-4 shadow-sm sm:px-8">
                <SparkleDoodle className="absolute -left-2 -top-2 h-5 w-5 animate-twinkle" fill="#F2B84B" />
                <SparkleDoodle className="absolute -bottom-2 -right-2 h-5 w-5 animate-twinkle" fill="#C8A9F4" />
                <p className="font-script text-2xl text-[#B84D70] sm:text-3xl">
                  {birthdayContent.cake.wishRevealed}
                </p>
                <p className="mt-1 max-w-sm font-body text-sm text-[#785060]">
                  {birthdayContent.cake.wishSubtext}
                </p>
              </div>

              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-[#E6D9FF] px-5 py-2.5 font-playful text-sm font-medium text-[#6942A3] shadow-sm transition hover:bg-[#DAC7FF]"
              >
                <Flame className="h-4 w-4 text-[#F09A3E]" />
                <span>{birthdayContent.cake.relightButton}</span>
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  )
}
