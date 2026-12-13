import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, CalendarPlus, Clock, Sparkles, Sun, Utensils } from 'lucide-react'
import { CornerFiligree, OrnamentalDivider } from './IndianMotifs'
import { downloadWeddingICS } from '../utils/calendar'

const CEREMONY_HIGHLIGHTS = [
  {
    icon: Calendar,
    label: 'Auspicious Date',
    value: 'Saturday, 19 December 2026',
  },
  {
    icon: Clock,
    label: 'Shubha Muhurtham',
    value: '10:30 AM',
  },
  {
    icon: Sparkles,
    label: 'Nakshatram',
    value: 'Sravana Nakshatram',
  },
  {
    icon: Sun,
    label: 'Lagnam',
    value: 'Dhanussu Lagnam',
  },
]

export default function CeremonyDetails() {
  return (
    <section
      id="ceremony-details"
      className="relative bg-ivory-silk py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.26em] text-[#8E1B35]">
            Sacred Rituals
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A0716]">
            Wedding Ceremony Details
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="font-serif italic text-lg sm:text-xl text-[#5D2430]">
            Grace us with your presence as we exchange sacred vows at the auspicious hour.
          </p>
        </motion.div>

        {/* Ornate Patrika Invitation Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="relative mt-10 sm:mt-14 rounded-3xl border-2 border-[#C89B3C]/65 bg-gradient-to-b from-[#FFFDF9] to-[#F6EBDC] p-6 sm:p-10 md:p-12 shadow-[0_20px_55px_rgba(74,7,22,0.1)]"
        >
          {/* Inner double border */}
          <div className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-2xl border border-[#C89B3C]/35" />

          {/* Corner ornaments */}
          <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-9 h-9 text-[#C89B3C]" />
          <CornerFiligree className="pointer-events-none absolute top-3 right-3 w-9 h-9 text-[#C89B3C] rotate-90" />
          <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 w-9 h-9 text-[#C89B3C] -rotate-90" />
          <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-9 h-9 text-[#C89B3C] rotate-180" />

          {/* 4 Sacred Details Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
            {CEREMONY_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex items-start gap-4 rounded-2xl border border-[#C89B3C]/35 bg-[#FBF6EE]/90 p-5 shadow-sm hover:shadow-md hover:border-[#C89B3C]/70 transition-all"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#6B0F24] to-[#3D0614] border border-[#E6C36A]/70 flex items-center justify-center text-[#F3D98B] shadow-inner">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading text-xs uppercase tracking-[0.2em] text-[#8E1B35]">
                      {item.label}
                    </p>
                    <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#3D0614]">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Lunch hospitality banner */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="relative z-10 mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#5B0B1E] via-[#6B0F24] to-[#5B0B1E] border border-[#E6C36A]/55 px-6 py-4 text-center text-[#FBF6EE] shadow-md"
          >
            <Utensils className="w-5 h-5 text-[#F3D98B] shrink-0" />
            <p className="font-serif text-lg sm:text-xl tracking-wide text-[#F4E3B2]">
              <span className="font-semibold text-[#FFF3C4]">Wedding Feast (Lunch):</span> Follows the ceremony.
            </p>
          </motion.div>

          <div className="relative z-10 mt-6 text-center">
            <button
              type="button"
              onClick={downloadWeddingICS}
              className="min-h-[42px] inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/65 bg-[#FBF6EE] px-5 py-2 text-xs sm:text-sm font-heading uppercase tracking-[0.12em] text-[#6B0F24] hover:bg-[#F4E9D8] transition-colors cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4 text-[#8E1B35]" />
              <span>Add to Apple / Outlook Calendar (.ics)</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
