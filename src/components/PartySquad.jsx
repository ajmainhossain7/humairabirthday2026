import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SQUAD_MEMBERS = [
  {
    id: 'cat',
    src: '/images/stickers/sticker-cat-omg.png',
    alt: 'Excited cat',
    bg: 'bg-[#FFD6E7]',
    ring: 'ring-[#F4A6B8]/45',
    bubble: 'OMG HBD!!',
    rotate: -6,
  },
  {
    id: 'cheems',
    src: '/images/stickers/sticker-cheems.png',
    alt: 'Chill Cheems dog',
    bg: 'bg-[#FFF0B8]',
    ring: 'ring-[#E8C164]/45',
    bubble: 'cake pls',
    rotate: 4,
  },
  {
    id: 'scream',
    src: '/images/stickers/sticker-scream-dog.png',
    alt: 'Happy screaming dog',
    bg: 'bg-[#E6D9FF]',
    ring: 'ring-[#CBB4F8]/55',
    bubble: 'YAAAY!!',
    rotate: -4,
  },
  {
    id: 'chunky',
    src: '/images/stickers/sticker-chunky-dog.png',
    alt: 'Cute chunky dog',
    bg: 'bg-[#D9EDFF]',
    ring: 'ring-[#A9D0FA]/50',
    bubble: 'so cute!',
    rotate: 5,
  },
  {
    id: 'sideeye',
    src: '/images/stickers/sticker-sideeye-dog.png',
    alt: 'Side-eye chihuahua',
    bg: 'bg-[#FCE4EC]',
    ring: 'ring-[#F4A6B8]/45',
    bubble: 'slay queen',
    rotate: -5,
  },
]

export default function PartySquad({ label = 'Your birthday hype squad' }) {
  const [activeId, setActiveId] = useState(null)

  const handleTap = (id) => {
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="mt-6 flex w-full flex-col items-center border-t border-dashed border-[#F2C6D5] pt-5">
      <p className="mb-3 font-playful text-[11px] font-medium uppercase tracking-wider text-[#B07E91]">
        {label}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
        {SQUAD_MEMBERS.map((member, idx) => {
          const isActive = activeId === member.id
          return (
            <div key={member.id} className="relative flex flex-col items-center">
              {/* Pop-up speech bubble on tap/click */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="pointer-events-none absolute -top-9 z-30 whitespace-nowrap rounded-full border border-[#F4A6B8]/60 bg-white px-2.5 py-0.5 font-playful text-[10px] font-semibold text-[#A83E63] shadow-md"
                  >
                    {member.bubble}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Clean Pastel Circular Sticker Seal */}
              <motion.button
                type="button"
                onClick={() => handleTap(member.id)}
                aria-label={`${member.alt} — tap to say hi`}
                initial={{ opacity: 0, y: 12, rotate: member.rotate }}
                animate={{
                  opacity: 1,
                  y: isActive ? -6 : 0,
                  rotate: isActive ? 0 : member.rotate,
                  scale: isActive ? 1.12 : 1,
                }}
                transition={{
                  opacity: { duration: 0.4, delay: 0.1 + idx * 0.06 },
                  y: { type: 'spring', stiffness: 300, damping: 18 },
                  rotate: { type: 'spring', stiffness: 260, damping: 18 },
                  scale: { type: 'spring', stiffness: 300, damping: 18 },
                }}
                whileHover={{ y: -5, rotate: 0, scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                className={`relative h-12 w-12 cursor-pointer overflow-hidden rounded-full border-[3px] border-white ${member.bg} ring-2 ${member.ring} shadow-[0_6px_14px_-4px_rgba(184,77,112,0.32)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8] sm:h-14 sm:w-14`}
              >
                <img
                  src={member.src}
                  alt={member.alt}
                  className="h-full w-full scale-105 object-cover object-top"
                  draggable="false"
                />
              </motion.button>
            </div>
          )
        })}
      </div>

      <p className="mt-2 font-hand text-base text-[#A97B8D]">
        tap them to cheer! ✨
      </p>
    </div>
  )
}
