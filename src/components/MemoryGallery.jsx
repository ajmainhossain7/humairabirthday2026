import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  ButterflySticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'

export default function MemoryGallery() {
  const photos = birthdayContent.memories.photos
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
    <section id="memories" className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A6B8]/50 bg-white/85 px-4 py-1 font-playful text-xs font-medium text-[#A95370] shadow-sm">
          <Camera className="h-3.5 w-3.5" />
          Scrapbook Pages
        </span>
        <h2 className="mt-3 font-script text-3xl text-[#B84D70] sm:text-5xl">
          {birthdayContent.memories.sectionTitle} 📸
        </h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[#7D5767] sm:text-base">
          {birthdayContent.memories.sectionSubtitle}
        </p>
      </motion.div>

      {/* Polaroid Grid — naturally expands when more photos are added */}
      <div className="relative grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {/* Cute connecting dotted garland across polaroids on desktop */}
        <svg
          viewBox="0 0 900 80"
          fill="none"
          className="pointer-events-none absolute inset-x-10 top-1/2 z-0 hidden h-20 w-[calc(100%-5rem)] -translate-y-1/2 lg:block"
          aria-hidden="true"
        >
          <path
            d="M0 40 Q150 5, 300 40 T600 40 T900 40"
            stroke="#E5A2B7"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>

        {photos.map((photo, index) => {
          const centerLastTablet =
            photos.length === 3 && index === 2
              ? 'md:col-span-2 lg:col-span-1'
              : ''

          return (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 36, rotate: photo.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ rotate: 0, y: -8, scale: 1.02 }}
              className={`group relative z-10 mx-auto w-full max-w-[380px] ${centerLastTablet}`}
            >
              {/* Washi Tape on Top */}
              <div
                className={`washi-tape absolute -top-4 left-1/2 z-20 h-8 w-32 -translate-x-1/2 rounded-[2px] ${photo.tapeColor}`}
                style={{ transform: `translateX(-50%) rotate(${photo.tapeAngle}deg)` }}
                aria-hidden="true"
              />

              {/* Corner Stickers */}
              {index % 3 === 0 ? (
                <>
                  <div className="pointer-events-none absolute -right-4 -top-3 z-20 animate-sway-gentle">
                    <FlowerSticker className="h-11 w-11 sm:h-12 sm:w-12" />
                  </div>
                  <div className="pointer-events-none absolute -bottom-4 -left-4 z-20 animate-float-slow">
                    <HeartDoodle className="h-9 w-9 sm:h-10 sm:w-10" fill="#FFABC4" />
                  </div>
                </>
              ) : index % 3 === 1 ? (
                <>
                  <div className="pointer-events-none absolute -left-5 -top-4 z-20 animate-float-slow">
                    <ButterflySticker className="h-12 w-12" />
                  </div>
                  <div className="pointer-events-none absolute -bottom-4 -right-3 z-20 animate-sway-gentle">
                    <BowSticker className="h-9 w-12" color="#E6D9FF" stroke="#9B7EC9" />
                  </div>
                </>
              ) : (
                <>
                  <div className="pointer-events-none absolute -right-4 -top-4 z-20 animate-twinkle">
                    <StarDoodle className="h-10 w-10 sm:h-11 sm:w-11" fill="#FFF0B8" stroke="#E0B04D" />
                  </div>
                  <div className="pointer-events-none absolute -bottom-4 -left-3 z-20 animate-float-reverse">
                    <FlowerSticker className="h-10 w-10 sm:h-11 sm:w-11" petal="#D9EDFF" stroke="#85B8EA" />
                  </div>
                </>
              )}

            {/* Polaroid Frame */}
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open full view of ${photo.caption}`}
              className="polaroid-shadow block w-full cursor-pointer rounded-[6px] border border-white/90 bg-[#FFFDFB] p-3.5 pb-6 text-left transition-shadow duration-300 group-hover:shadow-[0_20px_42px_-14px_rgba(184,77,112,0.35)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/60 sm:p-4 sm:pb-7"
            >
              {/* Photo Container — preserves aspect ratio cleanly without distortion */}
              <div className="relative overflow-hidden rounded-[3px] bg-[#FFF4F8]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`block h-auto w-full ${photo.aspectClass} object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                />

                {/* Hover zoom badge */}
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 font-playful text-[11px] font-medium text-[#A14D6A] opacity-90 shadow-sm backdrop-blur-sm transition group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Tap to view
                </span>
              </div>

              {/* Handwritten Caption Area */}
              <figcaption className="mt-4 flex flex-col items-center px-1 text-center">
                <div className="mb-1 flex items-center gap-1.5 font-playful text-[11px] uppercase tracking-widest text-[#B48A9B]">
                  <SparkleDoodle className="h-3 w-3" fill="#F4A6B8" />
                  <span>{photo.note}</span>
                  <SparkleDoodle className="h-3 w-3" fill="#BFA3F2" />
                </div>
                <p className="font-hand text-[1.7rem] font-semibold leading-tight text-[#5C3D4A] sm:text-[1.9rem]">
                  {photo.caption}
                </p>
              </figcaption>
            </button>
            </motion.figure>
          )
        })}
      </div>

      {/* Cute scrapbook bottom annotation */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-12 text-center font-hand text-xl text-[#9C6C7E]"
      >
        ...and so many more cute memories waiting to be pasted here! 🌷
      </motion.p>

      {/* Lightbox Modal */}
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
            aria-label="Photo lightbox"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col items-center rounded-xl border-2 border-white bg-[#FFFDFB] p-3.5 pb-6 shadow-2xl sm:p-5 sm:pb-7"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="absolute -right-3 -top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#F4A6B8] text-white shadow-lg transition hover:scale-105 hover:bg-[#E488A0]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Original uncropped image */}
              <div className="relative flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-lg bg-[#FFF4F8]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[68vh] w-auto max-w-full rounded-md object-contain"
                />
              </div>

              {/* Caption + Prev/Next controls */}
              <div className="mt-4 flex w-full items-center justify-between gap-3 px-1">
                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                  aria-label="Previous photo"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFD6E7] text-[#A84968] transition hover:bg-[#F8BBD0]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="min-w-0 text-center">
                  <p className="font-hand text-2xl font-semibold text-[#5C3D4A] sm:text-3xl">
                    {selectedPhoto.caption}
                  </p>
                  <p className="font-playful text-xs text-[#A97B8D]">
                    {selectedIndex + 1} of {photos.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % photos.length)}
                  aria-label="Next photo"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFD6E7] text-[#A84968] transition hover:bg-[#F8BBD0]"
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
