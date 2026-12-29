import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
  ButterflySticker,
} from './FloatingDecorations'

function CornerSpeechBubble({ text, className = '', tail = 'bottom' }) {
  return (
    <div
      className={`pointer-events-none absolute z-30 whitespace-nowrap rounded-full border-2 border-white bg-[#FFFDF9] px-3 py-1 font-playful text-[11px] font-semibold text-[#A83E63] shadow-[0_6px_16px_-4px_rgba(184,77,112,0.35)] sm:text-xs ${className}`}
    >
      {text}
      {tail === 'bottom' && (
        <span
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-white bg-[#FFFDF9]"
          aria-hidden="true"
        />
      )}
    </div>
  )
}

export default function OpeningScreen({ onOpen, onCelebrate }) {
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    if (onCelebrate) {
      setTimeout(() => onCelebrate(), 180)
    }
    setTimeout(() => {
      onOpen()
    }, 1050)
  }

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(4px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-12 sm:px-10"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, #FFD6E7 0%, transparent 45%), radial-gradient(circle at 82% 22%, #E6D9FF 0%, transparent 48%), radial-gradient(circle at 50% 88%, #D9EDFF 0%, transparent 50%), #FFF9F0',
      }}
    >
      {/* Subtle polka dot scrapbook overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#F4A6B8 1.2px, transparent 1.2px)',
          backgroundSize: '26px 26px',
        }}
        aria-hidden="true"
      />

      {/* Ambient small scrapbook doodles */}
      <div className="pointer-events-none absolute left-4 top-6 animate-float-slow sm:left-10 sm:top-10">
        <ButterflySticker className="h-9 w-9 sm:h-12 sm:w-12" />
      </div>
      <div className="pointer-events-none absolute right-5 top-8 animate-twinkle sm:right-12 sm:top-12">
        <StarDoodle className="h-7 w-7 sm:h-9 sm:w-9" />
      </div>
      <div className="pointer-events-none absolute bottom-10 left-6 animate-float-reverse sm:bottom-14 sm:left-14">
        <FlowerSticker className="h-9 w-9 sm:h-12 sm:w-12" />
      </div>
      <div className="pointer-events-none absolute bottom-20 right-6 hidden animate-sway-gentle sm:block sm:right-14">
        <HeartDoodle className="h-9 w-9 sm:h-11 sm:w-11" />
      </div>

      {/* Relative stage holding the central card + 4 bold corner meme pets */}
      <div className="relative z-10 mx-auto w-full max-w-[360px] sm:max-w-[460px] md:max-w-[500px]">
        {/* Soft pastel halo glow behind card & corner squad */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-[#FFD6E7]/50 via-transparent to-[#E6D9FF]/50 blur-2xl"
          aria-hidden="true"
        />

        {/* ── TOP-LEFT: Excited Cat ── */}
        <motion.div
          initial={{ opacity: 0, x: -24, y: -14, rotate: -10 }}
          animate={{
            opacity: opening ? 0 : 1,
            x: 0,
            y: [0, -7, 0],
            rotate: [-6, -2, -6],
          }}
          transition={{
            opacity: { duration: 0.45 },
            x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.08, rotate: 4 }}
          className="group absolute -left-3 -top-12 z-20 w-[4.8rem] cursor-pointer sm:-left-16 sm:-top-10 sm:w-32 md:-left-28 md:-top-8 md:w-40 lg:-left-36 lg:w-44"
        >
          <CornerSpeechBubble
            text="OMG HBD!!"
            className="-top-6 left-1/2 hidden -translate-x-1/2 -rotate-3 sm:block"
          />
          <img
            src="/images/stickers/sticker-cat-omg.png"
            alt="Excited cat celebrating birthday"
            className="meme-corner-sticker meme-bottom-fade w-full object-contain"
            draggable="false"
          />
        </motion.div>

        {/* ── TOP-RIGHT: Side-Eye Chihuahua ── */}
        <motion.div
          initial={{ opacity: 0, x: 24, y: -16, rotate: 10 }}
          animate={{
            opacity: opening ? 0 : 1,
            x: 0,
            y: [0, -6, 0],
            rotate: [5, 1, 5],
          }}
          transition={{
            opacity: { duration: 0.45 },
            x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
            rotate: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
          }}
          whileHover={{ scale: 1.08, rotate: -4 }}
          className="group absolute -right-2 -top-12 z-20 w-[4.3rem] cursor-pointer sm:-right-14 sm:-top-12 sm:w-28 md:-right-24 md:-top-10 md:w-36 lg:-right-32 lg:w-40"
        >
          <CornerSpeechBubble
            text="happy bday..."
            className="-top-6 left-1/2 hidden -translate-x-1/2 rotate-3 sm:block"
          />
          <img
            src="/images/stickers/sticker-sideeye-dog.png"
            alt="Cool side-eye chihuahua"
            className="meme-corner-sticker meme-bottom-fade w-full object-contain"
            draggable="false"
          />
        </motion.div>

        {/* ── BOTTOM-LEFT: Excited Screaming Dog ── */}
        <motion.div
          initial={{ opacity: 0, x: -24, y: 18, rotate: 8 }}
          animate={{
            opacity: opening ? 0 : 1,
            x: 0,
            y: [0, -8, 0],
            rotate: [4, -2, 4],
          }}
          transition={{
            opacity: { duration: 0.45 },
            x: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
            y: { duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
            rotate: { duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
          }}
          whileHover={{ scale: 1.08, rotate: -6 }}
          className="group absolute -bottom-12 -left-3 z-20 w-[4.8rem] cursor-pointer sm:-bottom-8 sm:-left-16 sm:w-32 md:-bottom-7 md:-left-28 md:w-40 lg:-left-36 lg:w-44"
        >
          <CornerSpeechBubble
            text="OPEN IT!!"
            className="-top-6 left-1/2 hidden -translate-x-1/2 rotate-2 sm:block"
          />
          <img
            src="/images/stickers/sticker-scream-dog.png"
            alt="Happy screaming dog"
            className="meme-corner-sticker meme-bottom-fade w-full object-contain"
            draggable="false"
          />
        </motion.div>

        {/* ── BOTTOM-RIGHT: Chill Sitting Cheems ── */}
        <motion.div
          initial={{ opacity: 0, x: 24, y: 18, rotate: -8 }}
          animate={{
            opacity: opening ? 0 : 1,
            x: 0,
            y: [0, -6, 0],
            rotate: [-4, 2, -4],
          }}
          transition={{
            opacity: { duration: 0.45 },
            x: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
            y: { duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
            rotate: { duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
          }}
          whileHover={{ scale: 1.08, rotate: 4 }}
          className="group absolute -bottom-11 -right-3 z-20 w-[4.8rem] cursor-pointer sm:-bottom-7 sm:-right-16 sm:w-32 md:-bottom-6 md:-right-28 md:w-36 lg:-right-36 lg:w-44"
        >
          <CornerSpeechBubble
            text="cake pls"
            className="-top-5 left-1/2 hidden -translate-x-1/2 -rotate-3 sm:block"
          />
          <img
            src="/images/stickers/sticker-cheems.png"
            alt="Chill sitting Cheems dog"
            className="meme-corner-sticker w-full object-contain"
            draggable="false"
          />
        </motion.div>

        {/* Main scrapbook card frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="paper-texture relative z-10 flex w-full flex-col items-center rounded-[2rem] border-2 border-white px-7 py-10 text-center shadow-[0_24px_60px_-20px_rgba(220,123,152,0.45)] sm:px-12 sm:py-12"
        >
          {/* Decorative top washi tape */}
          <div
            className="washi-tape absolute -top-4 left-1/2 h-8 w-36 -translate-x-1/2 -rotate-2 rounded-sm bg-[#FFD6E7]/90"
            aria-hidden="true"
          />

          {/* Small date badge */}
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#F4A6B8]/50 bg-[#FFF2F7] px-3.5 py-1 font-playful text-xs font-medium tracking-wide text-[#B35C77]">
            <Sparkles className="h-3.5 w-3.5" />
            {birthdayContent.birthdayDate}
          </span>

          {/* Main Heading */}
          <h1 className="font-script text-3xl leading-snug text-[#B84D70] sm:text-5xl">
            {birthdayContent.opening.heading}{' '}
            <span className="inline-block align-middle">
              <BowSticker className="inline h-8 w-11 sm:h-10 sm:w-14" />
            </span>
          </h1>

          <p className="mt-3 max-w-xs font-hand text-2xl leading-snug text-[#7B5263] sm:max-w-sm sm:text-[1.7rem]">
            {birthdayContent.opening.subtitle}
          </p>

          {/* Animated Gift Box */}
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Open birthday gift box"
            animate={
              opening
                ? { scale: [1, 1.08, 1.02] }
                : { y: [0, -10, 0] }
            }
            transition={
              opening
                ? { duration: 0.45 }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
            whileHover={!opening ? { scale: 1.06, rotate: [-1.5, 1.5, 0] } : {}}
            whileTap={!opening ? { scale: 0.96 } : {}}
            className="group relative my-7 flex h-40 w-40 cursor-pointer items-end justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/50 sm:my-8 sm:h-48 sm:w-48"
          >
            {/* Glow behind gift */}
            <div
              className={`absolute inset-4 rounded-full bg-gradient-to-tr from-[#FFD6E7] via-[#E6D9FF] to-[#FFF0B8] blur-2xl transition-opacity duration-500 ${
                opening ? 'scale-125 opacity-95' : 'opacity-65 group-hover:opacity-90'
              }`}
            />

            {/* Popping sparkles & hearts when opening */}
            <AnimatePresence>
              {opening && (
                <>
                  {[
                    { x: -64, y: -96, rot: -20, type: 'heart', delay: 0.05 },
                    { x: 68, y: -102, rot: 22, type: 'sparkle', delay: 0.08 },
                    { x: -28, y: -128, rot: -10, type: 'star', delay: 0.12 },
                    { x: 26, y: -124, rot: 14, type: 'heart', delay: 0.15 },
                    { x: 0, y: -148, rot: 0, type: 'flower', delay: 0.1 },
                  ].map((pop, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: 0, y: -35, scale: 0.2, opacity: 0 }}
                      animate={{ x: pop.x, y: pop.y, scale: 1.15, rotate: pop.rot, opacity: [0, 1, 1] }}
                      transition={{ duration: 0.65, delay: pop.delay, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute bottom-14 z-30"
                    >
                      {pop.type === 'heart' && <HeartDoodle className="h-9 w-9" fill="#FF8FAB" />}
                      {pop.type === 'sparkle' && <SparkleDoodle className="h-8 w-8" fill="#FFD166" />}
                      {pop.type === 'star' && <StarDoodle className="h-8 w-8" />}
                      {pop.type === 'flower' && <FlowerSticker className="h-10 w-10" />}
                    </motion.div>
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Gift Box composition */}
            <div className="relative h-40 w-40 sm:h-44 sm:w-44">
              {/* Lid + Bow */}
              <motion.div
                animate={
                  opening
                    ? { y: -76, x: 18, rotate: 24, opacity: 0 }
                    : { y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-3 z-20 flex flex-col items-center"
              >
                <div className="z-10 -mb-3">
                  <BowSticker className="h-12 w-20 drop-shadow-sm" color="#F48FB1" stroke="#B85374" />
                </div>
                <div className="relative h-9 w-[108%] rounded-xl border-2 border-[#C86D86] bg-gradient-to-b from-[#FFE3EF] to-[#F8BBD0] shadow-md">
                  <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 border-x border-[#C86D86]/50 bg-[#FFF0B8]" />
                  <div className="absolute left-3 top-1.5 h-1.5 w-8 rounded-full bg-white/60" />
                </div>
              </motion.div>

              {/* Box base */}
              <div className="absolute inset-x-2 bottom-2 top-16 z-10 overflow-hidden rounded-b-2xl rounded-t-sm border-2 border-[#C86D86] bg-gradient-to-b from-[#FFD6E7] via-[#FFC2DB] to-[#F8BBD0] shadow-[0_14px_24px_-10px_rgba(184,77,112,0.45)]">
                <motion.div
                  animate={{ opacity: opening ? 1 : 0 }}
                  className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#FFF3C4] to-transparent"
                />
                <div
                  className="absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: 'radial-gradient(#FFFFFF 2px, transparent 2px)',
                    backgroundSize: '18px 18px',
                  }}
                />
                <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 border-x border-[#C86D86]/50 bg-gradient-to-b from-[#FFF4CC] to-[#FFE194]" />
                <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 border-y border-[#C86D86]/35 bg-[#FFF4CC]/85" />
              </div>

              <div className="absolute bottom-0 left-1/2 h-3.5 w-32 -translate-x-1/2 rounded-full bg-[#B84D70]/15 blur-sm" />
            </div>
          </motion.button>

          {/* CTA Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={!opening ? { scale: 1.04 } : {}}
            whileTap={!opening ? { scale: 0.96 } : {}}
            disabled={opening}
            className="soft-btn-shadow relative z-30 inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF9EBC] via-[#F4A6B8] to-[#D8B4F8] px-7 py-3.5 font-playful text-base font-semibold text-white transition disabled:cursor-default sm:px-8 sm:py-4 sm:text-lg"
          >
            <Gift className="h-5 w-5" />
            <span>{opening ? 'Opening your surprise...' : `${birthdayContent.opening.buttonText} 🎁`}</span>
          </motion.button>

          <p className="mt-4 font-playful text-xs text-[#9C6F80]">
            {birthdayContent.opening.hintText}
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
