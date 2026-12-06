import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Music, Pause, Play } from 'lucide-react'

/**
 * Optional, user-controlled wedding background music player.
 *
 * To use your own local audio file later:
 * 1. Place an MP3 file at: public/music/wedding.mp3
 * 2. The player will automatically play it when the user presses Play.
 *
 * If no local file exists yet, it generates a gentle, royalty-free
 * Indian classical Raga Bhupali ambient drone & soft flute chime using Web Audio API.
 */
const LOCAL_MUSIC_PATH = '/music/wedding.mp3'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasLocalFile, setHasLocalFile] = useState(false)
  const audioRef = useRef(null)
  const synthRef = useRef({ ctx: null, timer: null, masterGain: null })

  // Check softly if the user has added a local file at public/music/wedding.mp3
  useEffect(() => {
    let cancelled = false
    fetch(LOCAL_MUSIC_PATH, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        if (!cancelled && res.ok && type.startsWith('audio/')) {
          setHasLocalFile(true)
        }
      })
      .catch(() => {
        // No local audio file yet; Web Audio fallback stays active.
      })
    return () => {
      cancelled = true
    }
  }, [])

  const stopSynth = useCallback(() => {
    const { ctx, timer, masterGain } = synthRef.current
    if (timer) {
      clearInterval(timer)
      synthRef.current.timer = null
    }
    if (ctx && masterGain) {
      try {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4)
        setTimeout(() => {
          if (synthRef.current.ctx === ctx) {
            ctx.close().catch(() => {})
            synthRef.current.ctx = null
            synthRef.current.masterGain = null
          }
        }, 450)
      } catch {
        ctx.close().catch(() => {})
        synthRef.current.ctx = null
      }
    }
  }, [])

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {})
    }
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime)
    masterGain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.2)
    masterGain.connect(ctx.destination)

    // Gentle Tanpura-like Sa-Pa harmonic drone (C4 + G3)
    const createDrone = (freq, vol) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.value = vol
      osc.connect(gain)
      gain.connect(masterGain)
      osc.start()
    }
    createDrone(130.81, 0.25) // Sa (C3)
    createDrone(196.0, 0.16)  // Pa (G3)
    createDrone(261.63, 0.12) // Sa (C4)

    // Raga Bhupali pentatonic notes (Sa Re Ga Pa Dha Sa')
    const ragaNotes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66]
    let step = 0

    const playChime = () => {
      if (ctx.state !== 'running') return
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const noteGain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(ragaNotes[step % ragaNotes.length], now)
      step += 1

      noteGain.gain.setValueAtTime(0.0001, now)
      noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.35)
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4)

      osc.connect(noteGain)
      noteGain.connect(masterGain)
      osc.start(now)
      osc.stop(now + 2.5)
    }

    playChime()
    const timer = setInterval(playChime, 2100)
    synthRef.current = { ctx, timer, masterGain }
  }, [])

  useEffect(() => {
    return () => {
      stopSynth()
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [stopSynth])

  const togglePlay = async () => {
    if (isPlaying) {
      if (hasLocalFile && audioRef.current) {
        audioRef.current.pause()
      } else {
        stopSynth()
      }
      setIsPlaying(false)
      return
    }

    if (hasLocalFile && audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
        return
      } catch {
        // Fall back to gentle synth if local audio cannot play
      }
    }

    await startSynth()
    setIsPlaying(true)
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {hasLocalFile && (
        <audio ref={audioRef} src={LOCAL_MUSIC_PATH} loop preload="none" />
      )}

      <button
        type="button"
        onClick={togglePlay}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        title={isPlaying ? 'Pause music' : 'Play auspicious melody'}
        className="group flex items-center gap-2.5 rounded-full border border-[#E6C36A]/75 bg-[#3D0614]/92 backdrop-blur-md px-4 py-2.5 text-[#FFF1B8] shadow-[0_10px_30px_rgba(37,3,12,0.45)] hover:bg-[#5B0B1E] transition-all cursor-pointer"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#E6C36A] to-[#B88424] text-[#2A040E]">
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </span>

        <span className="text-xs font-heading uppercase tracking-[0.14em] pr-0.5 hidden sm:inline">
          {isPlaying ? 'Music On' : 'Music'}
        </span>

        {isPlaying ? (
          <span className="flex items-end gap-0.5 h-3.5 pr-1" aria-hidden="true">
            <span className="w-0.5 bg-[#E6C36A] rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-2" />
            <span className="w-0.5 bg-[#E6C36A] rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3.5" />
            <span className="w-0.5 bg-[#E6C36A] rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-2.5" />
          </span>
        ) : (
          <Music className="w-3.5 h-3.5 text-[#E6C36A]/85 sm:hidden" />
        )}
      </button>
    </div>
  )
}
