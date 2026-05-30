"use client"

import { useRef, useState, useCallback } from "react"
import { motion } from "framer-motion"

function formatTime(seconds: number): string {
  if (!isFinite(seconds)) return "0:00"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

export function AudioPlayer({ src, title }: { src: string; title: string }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }, [isPlaying])

  const handleTimeUpdate = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    setCurrentTime(audio.currentTime)
    setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0)
  }, [])

  const handleLoaded = useCallback(() => {
    setDuration(audioRef.current?.duration ?? 0)
  }, [])

  const handleEnded = useCallback(() => {
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
  }, [])

  const seek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const bar = barRef.current
    const audio = audioRef.current
    if (!bar || !audio || !audio.duration) return
    const rect = bar.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audio.currentTime = ratio * audio.duration
  }, [])

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-full"
      style={{
        backgroundColor: "color-mix(in srgb, var(--color-ink) 5%, white)",
        border: "1px solid color-mix(in srgb, var(--color-ink) 10%, transparent)",
        width: "280px",
        minWidth: "280px",
      }}
    >
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoaded}
        onEnded={handleEnded}
        preload="metadata"
      />

      {/* Play/pause button */}
      <motion.button
        onClick={toggle}
        className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white"
        style={{ backgroundColor: "var(--color-coral)" }}
        whileTap={{ scale: 0.88 }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
            <rect x="0" y="0" width="4" height="14" rx="1" />
            <rect x="8" y="0" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
            <path d="M1 0.5L11 7L1 13.5V0.5Z" />
          </svg>
        )}
      </motion.button>

      {/* Progress bar */}
      <div className="flex-1 flex flex-col gap-1 min-w-0">
        <div
          ref={barRef}
          className="relative h-1.5 rounded-full cursor-pointer"
          style={{ backgroundColor: "color-mix(in srgb, var(--color-ink) 12%, transparent)" }}
          onClick={seek}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-none"
            style={{
              width: `${progress}%`,
              backgroundColor: "var(--color-indigo)",
            }}
          />
        </div>
        <div className="flex justify-between">
          <span
            className="font-mono text-[10px]"
            style={{ color: "var(--color-muted)" }}
          >
            {formatTime(currentTime)}
          </span>
          <span
            className="font-mono text-[10px]"
            style={{ color: "var(--color-muted)" }}
          >
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  )
}
