import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'

function CardSticker({ type }) {
  if (type === 'smile') return <StarDoodle className="h-9 w-9" fill="#FFF0B8" stroke="#E0B04D" />
  if (type === 'bow') return <BowSticker className="h-8 w-12" color="#F4A6B8" stroke="#B85B78" />
  if (type === 'sparkles') return <SparkleDoodle className="h-8 w-8" fill="#F2B84B" />
  if (type === 'heart') return <HeartDoodle className="h-8 w-8" fill="#FF9EBC" stroke="#D16487" />
  return <FlowerSticker className="h-9 w-9" petal="#FFE0EC" />
}

export default function SpecialThings() {
  const [lovedIds, setLovedIds] = useState([])

  const toggleLove = (id) => {
    setLovedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return (
    <section id="special" className="relative mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A6B8]/50 bg-white/85 px-4 py-1 font-playful text-xs font-medium text-[#A95370] shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          Sweet Reminders
        </span>
        <h2 className="mt-3 font-script text-3xl text-[#B84D70] sm:text-5xl">
          {birthdayContent.specialThings.title} 🌷
        </h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[#7D5767] sm:text-base">
          {birthdayContent.specialThings.subtitle}
        </p>
      </motion.div>

      {/* Five Scrapbook Cards */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {birthdayContent.specialThings.cards.map((card, index) => {
          const isLoved = lovedIds.includes(card.id)
          const spanCenter = index === 4 ? 'sm:col-span-2 sm:max-w-sm sm:mx-auto lg:col-span-1 lg:max-w-none' : ''

          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 32, rotate: card.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: card.rotation }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ rotate: 0, y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleLove(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggleLove(card.id)
                }
              }}
              aria-pressed={isLoved}
              className={`scrapbook-card-shadow group relative flex h-full cursor-pointer flex-col justify-between rounded-[1.5rem] border-2 ${card.border} ${card.bg} p-6 pt-8 transition-shadow duration-300 hover:shadow-[0_20px_36px_-14px_rgba(92,61,74,0.28)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/60 ${spanCenter}`}
            >
              {/* Washi tape top */}
              <div
                className={`washi-tape absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 rounded-[2px] ${card.tape}`}
                style={{ transform: `translateX(-50%) rotate(${index % 2 === 0 ? -4 : 4}deg)` }}
                aria-hidden="true"
              />

              {/* Subtle paper pin dot */}
              <div className="mb-4 flex items-start justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-white/75 font-hand text-2xl font-bold text-[#9A4E6A] shadow-sm">
                  {card.number}
                </span>
                <motion.div
                  animate={isLoved ? { scale: [1, 1.3, 1], rotate: [0, 12, -8, 0] } : {}}
                  transition={{ duration: 0.45 }}
                >
                  <CardSticker type={card.sticker} />
                </motion.div>
              </div>

              {/* Card Text */}
              <div className="flex-1">
                <h3 className="font-hand text-[1.85rem] font-bold leading-snug text-[#4E313D]">
                  {card.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#644452]">
                  {card.note}
                </p>
              </div>

              {/* Footer Tag + Tap Heart */}
              <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#5C3D4A]/15 pt-3">
                <span className="rounded-full bg-white/70 px-3 py-0.5 font-playful text-[11px] font-medium text-[#7F4D61]">
                  {card.tag}
                </span>

                <span className="inline-flex items-center gap-1 font-playful text-xs font-medium text-[#A94D6C]">
                  <Heart
                    className={`h-4 w-4 transition-transform ${
                      isLoved ? 'scale-125 fill-[#E85C84] text-[#E85C84]' : 'text-[#C27892] group-hover:scale-110'
                    }`}
                  />
                  {isLoved ? 'Saved!' : 'Tap'}
                </span>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
