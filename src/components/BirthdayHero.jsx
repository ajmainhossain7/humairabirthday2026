import React from 'react'
import { motion } from 'framer-motion'
import { CalendarHeart, ChevronDown, Sparkles } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'
import PartySquad from './PartySquad'

function PastelBalloon({ color, stripe, stringHeight = 72, className = '', delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 4.8 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center">
        <div
          className="relative h-16 w-12 rounded-[50%_50%_50%_50%/45%_45%_55%_55%] border border-white/80 shadow-[0_10px_20px_-8px_rgba(92,61,74,0.22)] sm:h-20 sm:w-16"
          style={{ background: `linear-gradient(135deg, ${color} 0%, ${stripe} 100%)` }}
        >
          <div className="absolute left-2.5 top-2.5 h-5 w-2.5 -rotate-12 rounded-full bg-white/60" />
        </div>
        <div
          className="h-2 w-2 -mt-0.5 rotate-45"
          style={{ backgroundColor: stripe }}
        />
        <svg width="16" height={stringHeight} viewBox={`0 0 16 ${stringHeight}`} fill="none" className="-mt-0.5">
          <path
            d={`M8 0 Q14 ${stringHeight * 0.3}, 8 ${stringHeight * 0.6} T8 ${stringHeight}`}
            stroke="#C892A6"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>
    </motion.div>
  )
}

export default function BirthdayHero() {
  const scrollToMemories = () => {
    const el = document.getElementById('memories')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-20 sm:min-h-screen sm:px-8 sm:pt-24"
    >
      {/* Decorative pastel bunting flags across top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 110" className="h-16 w-full sm:h-24" preserveAspectRatio="none">
          <path
            d="M0 18 Q300 72, 600 32 T1200 22"
            fill="none"
            stroke="#D7A1B3"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          {[
            { x: 75, y: 31, fill: '#FFD6E7' },
            { x: 185, y: 46, fill: '#E6D9FF' },
            { x: 300, y: 50, fill: '#FFF0B8' },
            { x: 420, y: 44, fill: '#D9EDFF' },
            { x: 540, y: 36, fill: '#F8BBD0' },
            { x: 660, y: 27, fill: '#FFD6E7' },
            { x: 780, y: 22, fill: '#E6D9FF' },
            { x: 900, y: 18, fill: '#FFF0B8' },
            { x: 1020, y: 18, fill: '#D9EDFF' },
            { x: 1130, y: 20, fill: '#F8BBD0' },
          ].map((flag, i) => (
            <polygon
              key={i}
              points={`${flag.x - 28},${flag.y - 3} ${flag.x + 28},${flag.y - 3} ${flag.x},${flag.y + 42}`}
              fill={flag.fill}
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </div>

      {/* Floating balloons left & right */}
      <PastelBalloon
        color="#FFD6E7"
        stripe="#F4A6B8"
        stringHeight={85}
        delay={0}
        className="absolute left-3 top-28 sm:left-10 md:left-20 md:top-32"
      />
      <PastelBalloon
        color="#E6D9FF"
        stripe="#CBB4F8"
        stringHeight={65}
        delay={0.9}
        className="absolute left-12 top-44 hidden sm:block md:left-32 md:top-48"
      />
      <PastelBalloon
        color="#D9EDFF"
        stripe="#A9D0FA"
        stringHeight={82}
        delay={0.5}
        className="absolute right-3 top-28 sm:right-10 md:right-20 md:top-32"
      />
      <PastelBalloon
        color="#FFF0B8"
        stripe="#F7CA6F"
        stringHeight={66}
        delay={1.3}
        className="absolute right-12 top-48 hidden sm:block md:right-32 md:top-52"
      />

      {/* Main scrapbook collage centerpiece */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center"
      >
        {/* Top scrapbook stickers cluster */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mb-4 flex items-center gap-3"
        >
          <SparkleDoodle className="h-5 w-5 animate-twinkle" fill="#F4A6B8" />
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#FFF2F7]/95 px-4 py-1.5 font-playful text-xs font-medium tracking-wide text-[#A64B6B] shadow-sm sm:text-sm">
            <CalendarHeart className="h-4 w-4 text-[#E07A9A]" />
            {birthdayContent.hero.dateTag}
          </span>
          <SparkleDoodle className="h-5 w-5 animate-twinkle" fill="#B99AEF" />
        </motion.div>

        {/* Central paper card layered with slight tilt behind main card */}
        <div className="relative w-full">
          <div
            className="absolute inset-2 -rotate-2 rounded-[2rem] bg-[#E6D9FF]/60 shadow-sm sm:inset-0"
            aria-hidden="true"
          />
          <div
            className="absolute inset-2 rotate-2 rounded-[2rem] bg-[#FFD6E7]/55 shadow-sm sm:inset-0"
            aria-hidden="true"
          />

          <div className="paper-texture relative rounded-[2rem] border-2 border-white px-6 py-10 shadow-[0_22px_50px_-18px_rgba(184,77,112,0.28)] sm:px-12 sm:py-14">
            {/* Washi tape corners */}
            <div className="washi-tape absolute -left-3 -top-3 h-7 w-24 -rotate-12 rounded-sm bg-[#D9EDFF]/85 sm:-left-5 sm:w-28" aria-hidden="true" />
            <div className="washi-tape absolute -right-3 -top-3 h-7 w-24 rotate-12 rounded-sm bg-[#FFD6E7]/85 sm:-right-5 sm:w-28" aria-hidden="true" />

            {/* Floating corner doodle stickers */}
            <div className="pointer-events-none absolute -bottom-5 -left-3 animate-sway-gentle sm:-left-6">
              <FlowerSticker className="h-12 w-12 sm:h-16 sm:w-16" />
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-2 animate-float-slow sm:-right-5">
              <HeartDoodle className="h-11 w-11 sm:h-14 sm:w-14" fill="#F8BBD0" />
            </div>

            <p className="mb-3 font-hand text-2xl text-[#9E6A80] sm:text-3xl">
              {birthdayContent.hero.label}
            </p>

            {/* Main Heading */}
            <h1 className="font-playful text-3xl font-semibold tracking-tight text-[#B84D70] sm:text-5xl md:text-[3.35rem] md:leading-[1.15]">
              {birthdayContent.hero.heading}{' '}
              <span className="inline-block animate-sway-gentle">💗</span>
            </h1>

            {/* Decorative Bow Divider */}
            <div className="my-5 flex items-center justify-center gap-3">
              <span className="h-0.5 w-12 rounded-full bg-gradient-to-r from-transparent to-[#F4A6B8] sm:w-20" />
              <BowSticker className="h-9 w-14 sm:h-11 sm:w-16" />
              <span className="h-0.5 w-12 rounded-full bg-gradient-to-l from-transparent to-[#F4A6B8] sm:w-20" />
            </div>

            {/* Name Highlight Sticker */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35, type: 'spring', stiffness: 180 }}
              className="mx-auto inline-flex items-center gap-2 rounded-2xl border-2 border-dashed border-[#F4A6B8] bg-[#FFF4F8] px-6 py-2.5 shadow-inner sm:px-8 sm:py-3"
            >
              <StarDoodle className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="font-script text-2xl text-[#A83E63] sm:text-4xl">
                {birthdayContent.herName}
              </span>
              <StarDoodle className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.div>

            {/* Subtitle */}
            <p className="mx-auto mt-5 max-w-md font-body text-base font-medium leading-relaxed text-[#6E4959] sm:text-lg">
              {birthdayContent.hero.subtitle}
            </p>

            {/* Tiny sparkle pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {['Sweetest Soul', 'Pure Sunshine', 'Forever Favourite'].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1 rounded-full border border-white bg-[#FFF9F0] px-3 py-1 font-playful text-xs text-[#8C5A6E] shadow-sm"
                >
                  <Sparkles className="h-3 w-3 text-[#E58AA6]" />
                  {chip}
                </span>
              ))}
            </div>

            {/* Clean circular pastel sticker seal strip */}
            <PartySquad label="Cheering for you today" />
          </div>
        </div>

        {/* Scroll down button */}
        <motion.button
          type="button"
          onClick={scrollToMemories}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-10 inline-flex cursor-pointer flex-col items-center gap-1 font-hand text-xl text-[#9B5D74] transition hover:text-[#B84D70]"
        >
          <span>{birthdayContent.hero.scrollHint}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#FFD6E7]/85 shadow-sm">
            <ChevronDown className="h-5 w-5 text-[#B84D70]" />
          </span>
        </motion.button>
      </motion.div>
    </section>
  )
}
