import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CalendarPlus, Check, ChevronDown, Clock, MapPin, Share2 } from 'lucide-react'
import { MandalaBackdrop, OrnamentalDivider, TempleToran } from './IndianMotifs'
import { copyToClipboard } from '../utils/clipboard'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent('Ravinder ❤️ Sravanthi — Wedding Ceremony') +
  '&dates=20261219T050000Z/20261219T083000Z' +
  '&details=' +
  encodeURIComponent(
    'Wedding of Chi. Ravinder Mudiraj & Chi. La.Sou. Sravanthi. Shubha Muhurtham: 10:30 AM (Sravana Nakshatram, Dhanussu Lagnam). Lunch follows the ceremony.'
  ) +
  '&location=' +
  encodeURIComponent(
    'S.L.N. Function Hall, Beside Kasthurba School, Jangaon Road, Palakurthy, Jangaon District, Telangana, India'
  )

export default function HeroSection() {
  const [shared, setShared] = useState(false)

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleShare = async () => {
    const shareData = {
      title: 'Ravinder ❤️ Sravanthi — Wedding Invitation',
      text: 'You are warmly invited to the wedding of Chi. Ravinder Mudiraj & Chi. La.Sou. Sravanthi on Saturday, 19 December 2026 (Muhurtham: 10:30 AM) at S.L.N. Function Hall, Palakurthy.',
      url: window.location.href,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch {
        return
      }
    }

    const ok = await copyToClipboard(`${shareData.text} ${shareData.url}`)
    if (ok) {
      setShared(true)
      setTimeout(() => setShared(false), 2500)
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center bg-royal-pattern text-[#FBF6EE] overflow-hidden pt-14 pb-12 sm:pt-16 sm:pb-16 px-4"
    >
      {/* Top festive temple toran */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <TempleToran className="w-full h-10 sm:h-14 opacity-90" />
      </div>

      {/* Subtle architectural arch frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-8 border border-[#C89B3C]/30 rounded-t-[130px] sm:rounded-t-[260px] rounded-b-3xl" />
      <div className="pointer-events-none absolute inset-5 sm:inset-10 border border-[#C89B3C]/15 rounded-t-[120px] sm:rounded-t-[250px] rounded-b-2xl" />

      {/* Rotating sacred mandala */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.13]">
        <MandalaBackdrop className="w-[460px] h-[460px] sm:w-[780px] sm:h-[780px] text-[#E6C36A] animate-slow-spin-reverse" />
      </div>

      {/* Soft rose-gold radial highlight */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[540px] sm:h-[540px] rounded-full bg-[#C89B3C]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Hero typography content */}
      <div className="relative z-20 max-w-3xl mx-auto text-center px-2 sm:px-4 pt-2">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="font-heading text-[11px] sm:text-sm uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#F3D98B]"
        >
          Subha Vivaha Mahotsavam
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-2.5 sm:mt-3 font-serif italic text-base sm:text-xl text-[#F7D9DC]"
        >
          With the blessings of our elders and loved ones
        </motion.p>

        {/* Groom & Bride full traditional names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 sm:mt-9 space-y-1.5 sm:space-y-3"
        >
          <p className="font-heading text-xs sm:text-base tracking-[0.15em] uppercase text-[#F4E3B2]/90">
            Chi. Ravinder Mudiraj
          </p>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-tight py-1">
            <span className="text-gold-gradient drop-shadow-[0_4px_20px_rgba(200,155,60,0.28)]">
              Ravinder
            </span>
            <span className="inline-block mx-2 sm:mx-4 text-2xl sm:text-5xl align-middle animate-pulse">
              ❤️
            </span>
            <span className="text-gold-gradient drop-shadow-[0_4px_20px_rgba(200,155,60,0.28)]">
              Sravanthi
            </span>
          </h1>

          <p className="font-heading text-xs sm:text-base tracking-[0.15em] uppercase text-[#F4E3B2]/90">
            Chi. La.Sou. Sravanthi
          </p>
        </motion.div>

        <OrnamentalDivider dark className="my-5 sm:my-7" />

        {/* Wedding tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55 }}
          className="font-serif italic text-lg sm:text-2xl text-[#FBF6EE]/95 max-w-xl mx-auto leading-relaxed px-2"
        >
          “Two souls, one sacred promise — beginning a lifetime of love, harmony, and togetherness.”
        </motion.p>

        {/* Date & Muhurtham pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.7 }}
          className="mt-6 sm:mt-8 inline-flex flex-col sm:flex-row items-center gap-2.5 sm:gap-6 rounded-2xl sm:rounded-full border border-[#C89B3C]/45 bg-[#25030C]/70 backdrop-blur-md px-5 sm:px-6 py-3 sm:py-3.5 shadow-lg"
        >
          <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F4E3B2]">
            <Calendar className="w-4 h-4 text-[#E6C36A]" />
            Saturday, 19 December 2026
          </span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#E6C36A]" />
          <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F4E3B2]">
            <Clock className="w-4 h-4 text-[#E6C36A]" />
            Muhurtham: 10:30 AM
          </span>
        </motion.div>

        {/* Quick actions for mobile & laptop visitors */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <button
            type="button"
            onClick={() => scrollToSection('venue')}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-[#E6C36A]/55 bg-[#4A0716]/75 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFF1B8] hover:bg-[#6B0F24] transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#E6C36A]" />
            <span>Venue &amp; Map</span>
          </button>

          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-[#E6C36A]/55 bg-[#4A0716]/75 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFF1B8] hover:bg-[#6B0F24] transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5 text-[#E6C36A]" />
            <span>Save the Date</span>
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-[#E6C36A]/55 bg-[#4A0716]/75 px-4 py-2 text-xs sm:text-sm font-medium text-[#FFF1B8] hover:bg-[#6B0F24] transition-colors cursor-pointer"
          >
            {shared ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E6C36A]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#E6C36A]" />
                <span>Share Invite</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Scroll down button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="mt-8 sm:mt-10"
        >
          <button
            type="button"
            onClick={() => scrollToSection('couple-gallery')}
            className="inline-flex flex-col items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#F3D98B]/80 hover:text-[#FFF1B8] transition-colors cursor-pointer"
          >
            <span>Celebrate With Us</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
