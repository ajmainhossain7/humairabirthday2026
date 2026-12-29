import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Smile, X, ZoomIn } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'
import {
  BowSticker,
  ButterflySticker,
  FlowerSticker,
  HeartDoodle,
  SparkleDoodle,
  StarDoodle,
} from './FloatingDecorations'

function CornerSticker({ index }) {
  const mod = index % 4
  if (mod === 0) return <HeartDoodle className="h-8 w-8" fill="#FFABC4" />
  if (mod === 1) return <StarDoodle className="h-8 w-8" fill="#FFF0B8" stroke="#E0B04D" />
  if (mod === 2) return <FlowerSticker className="h-8 w-8" petal="#D9EDFF" stroke="#85B8EA" />
  return <BowSticker className="h-7 w-10" color="#E6D9FF" stroke="#9B7EC9" />
}

export default function WeSection() {
  const { we } = birthdayContent
  const photos = we.photos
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
    <section id="we" className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-22">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="mb-12 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A6B8]/50 bg-white/90 px-4 py-1 font-playful text-xs font-medium text-[#A95370] shadow-sm">
          <Smile className="h-3.5 w-3.5" />
          {we.badge}
        </span>
        <h2 className="mt-3 font-script text-4xl text-[#B84D70] sm:text-5xl">
          {we.sectionTitle} 😂💗
        </h2>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[#7D5767] sm:text-base">
          {we.sectionSubtitle}
        </p>
      </motion.div>

      {/* Playful Scrapbook Pinboard */}
      <div className="relative rounded-[2.25rem] border-2 border-white bg-gradient-to-br from-[#FFF4F8]/90 via-[#FFFDF9]/95 to-[#F3EDFF]/90 px-5 py-12 shadow-[0_22px_55px_-20px_rgba(184,77,112,0.22)] sm:px-8 sm:py-14">
        {/* Decorative top corner stickers */}
        <div className="pointer-events-none absolute -left-3 -top-4 hidden animate-float-slow sm:block">
          <ButterflySticker className="h-12 w-12" />
        </div>
        <div className="pointer-events-none absolute -right-3 -top-4 hidden animate-sway-gentle sm:block">
          <FlowerSticker className="h-12 w-12" />
        </div>

        {/* Flex-wrap centers the 7 Polaroids cleanly across every screen size */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-10 sm:gap-x-8 sm:gap-y-12">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 28, rotate: photo.rotation * 1.3 }}
              whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.35) }}
              whileHover={{ rotate: 0, y: -8, scale: 1.04, zIndex: 20 }}
              className="group relative w-full max-w-[270px] sm:w-[235px] lg:w-[242px]"
            >
              {/* Washi tape top */}
              <div
                className={`washi-tape absolute -top-3.5 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-[2px] ${photo.tapeColor}`}
                style={{ transform: `translateX(-50%) rotate(${photo.tapeAngle}deg)` }}
                aria-hidden="true"
              />

              {/* Small corner doodle sticker */}
              <div
                className={`pointer-events-none absolute z-20 ${
                  index % 2 === 0 ? '-bottom-3 -right-3' : '-bottom-3 -left-3'
                }`}
              >
                <CornerSticker index={index} />
              </div>

              {/* Polaroid Card */}
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open full view of ${photo.caption}`}
                className="polaroid-shadow block w-full cursor-pointer rounded-[6px] border border-white/95 bg-[#FFFDFB] p-2.5 pb-4 text-left transition-shadow duration-300 group-hover:shadow-[0_18px_36px_-12px_rgba(184,77,112,0.34)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/60"
              >
                <div className="relative overflow-hidden rounded-[3px] bg-[#FFF4F8]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`block h-auto w-full ${photo.aspectClass} object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/88 px-2 py-0.5 font-playful text-[10px] font-medium text-[#A14D6A] opacity-0 shadow-sm backdrop-blur-sm transition group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                    View
                  </span>
                </div>

                <figcaption className="mt-3 flex flex-col items-center px-1 text-center">
                  <div className="mb-0.5 flex items-center gap-1 font-playful text-[10px] uppercase tracking-wider text-[#B48A9B]">
                    <SparkleDoodle className="h-2.5 w-2.5" fill="#F4A6B8" />
                    <span>{photo.note}</span>
                    <SparkleDoodle className="h-2.5 w-2.5" fill="#BFA3F2" />
                  </div>
                  <p className="font-hand text-[1.45rem] font-semibold leading-tight text-[#5C3D4A]">
                    {photo.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>

        <p className="mt-12 text-center font-hand text-2xl text-[#9B5D74]">
          Seriously though, laughing with you is my favourite thing ever! 💗
        </p>
      </div>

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
            aria-label="We gallery lightbox"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-xl flex-col items-center rounded-xl border-2 border-white bg-[#FFFDFB] p-3.5 pb-6 shadow-2xl sm:p-5 sm:pb-7"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo preview"
                className="absolute -right-3 -top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#F4A6B8] text-white shadow-lg transition hover:scale-105 hover:bg-[#E488A0]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-lg bg-[#FFF4F8]">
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
