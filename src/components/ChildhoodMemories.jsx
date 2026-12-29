import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Baby, ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'

export default function ChildhoodMemories() {
  const { childhood } = birthdayContent
  const photos = childhood.photos
  const [selectedIndex, setSelectedIndex] = useState(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % photos.length)
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, photos.length])

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  return (
    <section id="childhood" className="relative mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-22">
      {/* Vintage scrapbook panel wrapping the childhood throwback */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-[2.25rem] border-2 border-white bg-gradient-to-br from-[#FFF9ED] via-[#FFF4F8] to-[#F7F1FF] px-5 py-12 shadow-[0_22px_55px_-20px_rgba(170,120,100,0.22)] sm:px-10 sm:py-16"
      >
        {/* Decorative top corner washi tapes */}
        <div
          className="washi-tape absolute -left-3 -top-3 h-7 w-24 -rotate-12 rounded-sm bg-[#FFF0B8]/90 sm:-left-5 sm:w-28"
          aria-hidden="true"
        />
        <div
          className="washi-tape absolute -right-3 -top-3 h-7 w-24 rotate-12 rounded-sm bg-[#FFD6E7]/90 sm:-right-5 sm:w-28"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EBC986]/70 bg-white/90 px-4 py-1 font-playful text-xs font-medium text-[#9F7339] shadow-sm">
            <Baby className="h-3.5 w-3.5" />
            {childhood.badge}
          </span>
          <h2 className="mt-3 font-script text-3xl text-[#B84D70] sm:text-5xl">
            {childhood.sectionTitle} ✨
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-sm text-[#7D5767] sm:text-base">
            {childhood.sectionSubtitle}
          </p>

          {/* Milestone timeline pill */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#E8C587] bg-[#FFFDF7] px-5 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#DDA448]" />
            <span className="font-playful text-xs font-semibold text-[#8A5D2A] sm:text-sm">
              {childhood.milestoneLabel}
            </span>
            <span className="hidden text-[#D6B484] sm:inline">•</span>
            <span className="font-hand text-xl font-semibold text-[#B84D70]">
              {childhood.milestoneNote}
            </span>
          </div>
        </div>

        {/* Two Vintage Polaroid Frames */}
        <div className="relative mx-auto grid max-w-3xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-10">
          {/* Dotted thread connecting baby -> toddler */}
          <svg
            viewBox="0 0 180 50"
            fill="none"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 hidden w-36 -translate-x-1/2 -translate-y-1/2 md:block"
            aria-hidden="true"
          >
            <path
              d="M0 25 Q45 2, 90 25 T180 25"
              stroke="#E2B980"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
          </svg>

          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 32, rotate: photo.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.14 }}
              whileHover={{ rotate: 0, y: -7, scale: 1.02 }}
              className="group relative z-10 mx-auto w-full max-w-[330px]"
            >
              {/* Washi Tape */}
              <div
                className={`washi-tape absolute -top-4 left-1/2 z-20 h-7 w-28 -translate-x-1/2 rounded-[2px] ${photo.tapeColor}`}
                style={{ transform: `translateX(-50%) rotate(${photo.tapeAngle}deg)` }}
                aria-hidden="true"
              />

              {/* Nostalgic Stickers */}
              {index === 0 ? (
                <>
                  <div className="pointer-events-none absolute -right-4 -top-3 z-20 animate-twinkle">
                    <StarDoodle className="h-10 w-10" fill="#FFF0B8" stroke="#DFA847" />
                  </div>
                  <div className="pointer-events-none absolute -bottom-3 -left-3 z-20 animate-float-slow">
                    <HeartDoodle className="h-9 w-9" fill="#FFCBD9" />
                  </div>
                </>
              ) : (
                <>
                  <div className="pointer-events-none absolute -left-4 -top-4 z-20 animate-sway-gentle">
                    <BowSticker className="h-9 w-13" color="#FFD6E7" stroke="#C86D86" />
                  </div>
                  <div className="pointer-events-none absolute -bottom-4 -right-3 z-20 animate-float-reverse">
                    <FlowerSticker className="h-10 w-10" petal="#FFF0B8" center="#F4A6B8" stroke="#DDA448" />
                  </div>
                </>
              )}

              {/* Vintage Cream Polaroid Frame */}
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open full view of ${photo.caption}`}
                className="polaroid-shadow block w-full cursor-pointer rounded-[6px] border border-[#F4E7CF] bg-[#FFFBF2] p-3.5 pb-6 text-left transition-shadow duration-300 group-hover:shadow-[0_20px_40px_-14px_rgba(160,110,80,0.3)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/60"
              >
                <div className="relative overflow-hidden rounded-[3px] bg-[#F7EEDB]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`block h-auto w-full ${photo.aspectClass} object-cover ${photo.objectPosition} sepia-[0.06] contrast-[1.02] transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/88 px-2.5 py-1 font-playful text-[11px] font-medium text-[#9A6340] opacity-90 shadow-sm backdrop-blur-sm">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Tap to view
                  </span>
                </div>

                <figcaption className="mt-4 flex flex-col items-center text-center">
                  <div className="mb-1 flex items-center gap-1.5 font-playful text-[11px] uppercase tracking-wider text-[#B38B63]">
                    <SparkleDoodle className="h-3 w-3" fill="#E6B45A" />
                    <span>{photo.note}</span>
                    <SparkleDoodle className="h-3 w-3" fill="#F4A6B8" />
                  </div>
                  <p className="font-hand text-[1.6rem] font-semibold leading-tight text-[#5C3D4A] sm:text-[1.75rem]">
                    {photo.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>

        <p className="mt-10 text-center font-hand text-2xl text-[#9B6D52]">
          From a tiny angel in 2007 to the sweetest girl in 2026! 💗
        </p>
      </motion.div>

      {/* Lightbox Modal for Childhood Photos */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#422531]/75 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Childhood photo lightbox"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-xl flex-col items-center rounded-xl border-2 border-white bg-[#FFFBF2] p-3.5 pb-6 shadow-2xl sm:p-5 sm:pb-7"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close childhood photo preview"
                className="absolute -right-3 -top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#F4A6B8] text-white shadow-lg transition hover:scale-105 hover:bg-[#E488A0]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F7EEDB]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[68vh] w-auto max-w-full rounded-md object-contain"
                />
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-3 px-1">
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                  aria-label="Previous childhood photo"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFF0B8] text-[#8F642B] transition hover:bg-[#FFE392]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="min-w-0 text-center">
                  <p className="font-hand text-2xl font-semibold text-[#5C3D4A] sm:text-3xl">
                    {selectedPhoto.caption}
                  </p>
                  <p className="font-playful text-xs text-[#A38160]">
                    {selectedIndex + 1} of {photos.length} • {birthdayContent.birthDate}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % photos.length)}
                  aria-label="Next childhood photo"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFF0B8] text-[#8F642B] transition hover:bg-[#FFE392]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
