import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { GaneshaEmblem, MandalaBackdrop, OrnamentalDivider } from './IndianMotifs'
import FloatingPetals from './FloatingPetals'

export default function WelcomeScreen({ onOpen }) {
  return (
    <motion.div
      key="welcome-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 h-[100dvh] flex items-center justify-center bg-royal-pattern text-[#FBF6EE] overflow-y-auto overflow-x-hidden px-5 py-6 sm:py-10"
    >
      {/* Ambient gold particles and floating petals */}
      <FloatingPetals count={16} variant="rich" />

      {/* Rotating background mandala */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
        <MandalaBackdrop className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] text-[#E6C36A] animate-slow-spin" />
      </div>

      {/* Ornate temple border frame */}
      <div className="pointer-events-none fixed inset-2.5 sm:inset-6 border border-[#C89B3C]/40 rounded-2xl">
        <div className="absolute inset-1.5 border border-[#C89B3C]/20 rounded-xl" />
      </div>

      {/* Center invitation card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-20 max-w-lg w-full my-auto text-center flex flex-col items-center px-2"
      >
        {/* Lord Ganesha Emblem */}
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="mb-2 sm:mb-3"
        >
          <GaneshaEmblem className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-[0_0_24px_rgba(230,195,106,0.35)]" />
        </motion.div>

        {/* Sacred invocation */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.32em' }}
          animate={{ opacity: 1, letterSpacing: '0.18em' }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-heading text-xs sm:text-sm uppercase text-[#F3D98B] tracking-[0.18em] mb-1.5"
        >
          ॥ శ్రీ గణేశాయ నమః ॥
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-gold-gradient font-bold tracking-wide leading-snug"
        >
          Shree Ganeshaya Namaha
        </motion.h1>

        <OrnamentalDivider dark className="my-4 sm:my-5" />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.6 }}
          className="font-serif italic text-lg sm:text-2xl text-[#F4E3B2] leading-relaxed max-w-md px-1"
        >
          Together with our families, we invite you to celebrate our wedding.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-3 sm:mt-4 font-heading text-sm sm:text-base tracking-[0.18em] uppercase text-[#F7D9DC]/90"
        >
          Ravinder <span className="text-[#E6C36A] mx-1">❤️</span> Sravanthi
        </motion.p>

        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-6 sm:mt-8 min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E6C36A]/80 bg-gradient-to-r from-[#8E1B35] via-[#6B0F24] to-[#8E1B35] px-7 py-3.5 text-sm sm:text-base font-heading tracking-[0.12em] uppercase text-[#FFF3C4] shadow-[0_10px_35px_rgba(200,155,60,0.3)] transition-all hover:shadow-[0_14px_45px_rgba(230,195,106,0.45)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C36A]"
        >
          <Sparkles className="w-4 h-4 text-[#F3D98B] transition-transform duration-500 group-hover:rotate-45" />
          <span>Open Wedding Invitation</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 1.2 }}
          className="mt-3.5 text-xs text-[#F4E3B2]/75 tracking-wider"
        >
          13 December 2026 • Palakurthy, Telangana
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
