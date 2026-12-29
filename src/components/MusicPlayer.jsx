import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { birthdayContent } from '../data/birthdayContent'

/**
 * Soft music-box fallback melody (gentle "Happy Birthday" lullaby notes)
 * used ONLY if /music/birthday-background.mp3 is missing or fails to load.
 * Never autoplays — starts strictly on user click.
 */
const LULLABY_NOTES = [
  // freq (Hz), duration (s)
  [261.63, 0.36], [261.63, 0.22], [293.66, 0.56], [261.63, 0.56], [349.23, 0.56], [329.63, 0.95],
  [261.63, 0.36], [261.63, 0.22], [293.66, 0.56], [261.63, 0.56], [392.0, 0.56], [349.23, 0.95],
  [261.63, 0.36], [261.63, 0.22], [523.25, 0.56], [440.0, 0.56], [349.23, 0.52], [329.63, 0.52], [293.66, 0.85],
  [466.16, 0.36], [466.16, 0.22], [440.0, 0.56], [349.23, 0.56], [392.0, 0.56], [349.23, 1.15],
]

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const chimeCtxRef = useRef(null)
  const chimeGainRef = useRef(null)
  const chimeTimerRef = useRef(null)
  const noteIdxRef = useRef(0)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [usingChimeFallback, setUsingChimeFallback] = useState(false)
  const [showTip, setShowTip] = useState(false)

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (chimeTimerRef.current) clearTimeout(chimeTimerRef.current)
      if (chimeCtxRef.current && chimeCtxRef.current.state !== 'closed') {
        chimeCtxRef.current.close().catch(() => {})
      }
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
    if (chimeGainRef.current && chimeCtxRef.current) {
      chimeGainRef.current.gain.setValueAtTime(
        isMuted ? 0 : 0.14,
        chimeCtxRef.current.currentTime,
      )
    }
  }, [isMuted])

  const stopChimes = () => {
    if (chimeTimerRef.current) {
      clearTimeout(chimeTimerRef.current)
      chimeTimerRef.current = null
    }
  }

  const startChimes = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    if (!chimeCtxRef.current || chimeCtxRef.current.state === 'closed') {
      chimeCtxRef.current = new AudioCtx()
      chimeGainRef.current = chimeCtxRef.current.createGain()
      chimeGainRef.current.gain.value = isMuted ? 0 : 0.14
      chimeGainRef.current.connect(chimeCtxRef.current.destination)
    }

    if (chimeCtxRef.current.state === 'suspended') {
      chimeCtxRef.current.resume().catch(() => {})
    }

    stopChimes()

    const playNext = () => {
      const ctx = chimeCtxRef.current
      const masterGain = chimeGainRef.current
      if (!ctx || !masterGain) return

      const [freq, dur] = LULLABY_NOTES[noteIdxRef.current % LULLABY_NOTES.length]
      noteIdxRef.current += 1

      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const env = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)

      // Gentle music-box bell envelope
      env.gain.setValueAtTime(0.0001, now)
      env.gain.exponentialRampToValueAtTime(0.65, now + 0.025)
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45)

      osc.connect(env)
      env.connect(masterGain)
      osc.start(now)
      osc.stop(now + dur * 1.5)

      chimeTimerRef.current = setTimeout(playNext, dur * 1000)
    }

    playNext()
  }

  const togglePlay = async () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause()
      stopChimes()
      setIsPlaying(false)
      return
    }

    // Try local MP3 file first unless we already fell back to music-box chimes
    if (!usingChimeFallback && audioRef.current) {
      try {
        audioRef.current.volume = 0.55
        audioRef.current.muted = isMuted
        await audioRef.current.play()
        setIsPlaying(true)
        return
      } catch {
        setUsingChimeFallback(true)
        setShowTip(true)
        setTimeout(() => setShowTip(false), 5000)
      }
    }

    // Graceful built-in music-box chime playback so Play always works!
    startChimes()
    setIsPlaying(true)
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {/* Hidden audio element referencing editable local track */}
      <audio
        ref={audioRef}
        src={birthdayContent.music.audioSrc}
        loop
        preload="none"
        onError={() => {
          setUsingChimeFallback(true)
        }}
      />

      {/* Helpful gentle note if using built-in chime mode */}
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className="max-w-[230px] rounded-2xl border border-white bg-[#FFFDF9]/95 px-3.5 py-2 text-right font-playful text-[11px] leading-snug text-[#7D5264] shadow-lg backdrop-blur-md"
          >
            Playing gentle music-box chimes 🎶
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Player Pill */}
      <div className="flex items-center gap-2 rounded-full border-2 border-white bg-[#FFFDF9]/92 py-1.5 pl-2 pr-2.5 shadow-[0_12px_28px_-10px_rgba(184,77,112,0.45)] backdrop-blur-md">
        {/* Play/Pause Button */}
        <motion.button
          type="button"
          onClick={togglePlay}
          whileTap={{ scale: 0.92 }}
          aria-label={isPlaying ? 'Pause birthday music' : 'Play birthday music'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#FF9EBC] to-[#D8B4F8] text-white shadow-sm transition hover:brightness-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6B8]/50"
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="ml-0.5 h-4 w-4 fill-white" />}
        </motion.button>

        {/* Track info + animated equalizer */}
        <div className="flex flex-col pr-1 text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-playful text-xs font-semibold text-[#5C3D4A]">
              {birthdayContent.music.title}
            </span>
            {isPlaying && !isMuted ? (
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span className="animate-eq-1 h-3 w-[2.5px] rounded-full bg-[#E87A9A]" />
                <span className="animate-eq-2 h-3 w-[2.5px] rounded-full bg-[#B99AEF]" />
                <span className="animate-eq-3 h-3 w-[2.5px] rounded-full bg-[#F4A6B8]" />
              </span>
            ) : (
              <Music className="h-3 w-3 text-[#C892A6]" />
            )}
          </div>
          <span className="font-body text-[10px] text-[#9A6F80]">
            {isPlaying
              ? usingChimeFallback
                ? 'Music-box chimes'
                : 'Now playing'
              : 'Tap play for music'}
          </span>
        </div>

        {/* Mute/Unmute Button */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFF0F6] text-[#A95370] transition hover:bg-[#FFD6E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8]"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </div>
  )
}
