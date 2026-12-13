import React from 'react'
import { motion } from 'framer-motion'
import { MandalaBackdrop, OrnamentalDivider, TempleToran } from './IndianMotifs'

export default function FooterSection() {
  return (
    <footer className="relative bg-royal-pattern text-[#FBF6EE] pt-16 pb-24 sm:pb-24 px-4 overflow-hidden text-center">
      {/* Subtle rotating mandala */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
        <MandalaBackdrop className="w-[440px] h-[440px] text-[#E6C36A] animate-slow-spin" />
      </div>

      {/* Top floral garland border */}
      <div className="absolute top-0 left-0 right-0 opacity-85">
        <TempleToran className="w-full h-10 sm:h-12" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-2xl mx-auto pt-4"
      >
        {/* Floral lotus crest */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-5 w-14 h-14 rounded-full border border-[#E6C36A]/55 bg-[#2A040E]/75 flex items-center justify-center shadow-[0_0_25px_rgba(230,195,106,0.2)]"
        >
          <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M18 5 C22 12, 22 20, 18 28 C14 20, 14 12, 18 5 Z"
              stroke="#E6C36A"
              strokeWidth="1.5"
              fill="#E6C36A"
              fillOpacity="0.22"
            />
            <path d="M18 28 C11 23, 7 16, 6 10 C12 13, 16 19, 18 28 Z" stroke="#F7D9DC" strokeWidth="1.4" />
            <path d="M18 28 C25 23, 29 16, 30 10 C24 13, 20 19, 18 28 Z" stroke="#F7D9DC" strokeWidth="1.4" />
          </svg>
        </motion.div>

        <p className="font-serif italic text-2xl sm:text-3xl text-[#F4E3B2] leading-relaxed px-2">
          “Your presence will make our celebration even more special.”
        </p>

        <OrnamentalDivider dark className="my-6" />

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-gold-gradient">
          Ravinder <span className="text-2xl sm:text-3xl align-middle">❤️</span> Sravanthi
        </h2>

        <p className="mt-3 font-heading text-sm sm:text-base uppercase tracking-[0.22em] text-[#F7D9DC]/90">
          Saturday, 19 December 2026
        </p>

        <p className="mt-2 text-xs sm:text-sm text-[#F4E3B2]/70">
          S.L.N. Function Hall • Palakurthy, Jangaon District, Telangana
        </p>
      </motion.div>
    </footer>
  )
}
