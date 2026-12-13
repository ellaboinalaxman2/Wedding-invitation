import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MandalaBackdrop, OrnamentalDivider } from './IndianMotifs'

// Target: Saturday, 19 December 2026 at 10:30 AM IST (+05:30)
const WEDDING_TARGET_MS = new Date('2026-12-19T10:30:00+05:30').getTime()

function computeTimeLeft() {
  const diff = WEDDING_TARGET_MS - Date.now()
  if (diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <section
      id="countdown"
      className="relative bg-royal-pattern text-[#FBF6EE] py-16 sm:py-22 px-4 overflow-hidden"
    >
      {/* Subtle mandala glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
        <MandalaBackdrop className="w-[460px] h-[460px] text-[#E6C36A] animate-slow-spin" />
      </div>

      {/* Top and bottom gold borders */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/60 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/60 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F3D98B]">
            Counting Every Sacred Moment
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-gold-gradient">
            Countdown to the Muhurtham
          </h2>
          <OrnamentalDivider dark className="my-5" />
        </motion.div>

        {timeLeft.finished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 inline-block rounded-2xl border border-[#E6C36A]/60 bg-[#25030C]/75 px-8 py-6"
          >
            <p className="font-serif italic text-2xl sm:text-3xl text-[#F4E3B2]">
              Shubha Muhurtham Has Arrived — Blessings to Ravinder &amp; Sravanthi!
            </p>
          </motion.div>
        ) : (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 max-w-3xl mx-auto">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-[#C89B3C]/55 bg-gradient-to-b from-[#5B0B1E]/85 to-[#2A040E]/95 p-5 sm:p-6 shadow-[0_14px_35px_rgba(0,0,0,0.35)]"
              >
                {/* Inner hairline */}
                <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#E6C36A]/20" />

                <span className="block font-display text-4xl sm:text-5xl font-bold text-gold-gradient tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-2 block font-heading text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#F7D9DC]/90">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}

        <p className="mt-7 font-serif italic text-base sm:text-lg text-[#F4E3B2]/85">
          Saturday, 19 December 2026 • 10:30 AM IST
        </p>
      </div>
    </section>
  )
}
