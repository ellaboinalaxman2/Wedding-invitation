import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'couple-gallery', label: 'Photos' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'ceremony-details', label: 'Ceremony' },
  { id: 'venue', label: 'Venue' },
  { id: 'family-invitation', label: 'Family' },
]

export default function QuickNav() {
  const [visible, setVisible] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Sticky quick-jump pill bar for mobile & laptop */}
      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Wedding sections navigation"
            className="fixed top-3 left-1/2 -translate-x-1/2 z-40 max-w-[94vw]"
          >
            <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar rounded-full border border-[#E6C36A]/55 bg-[#2A040E]/90 backdrop-blur-md px-2 py-1.5 shadow-[0_10px_30px_rgba(24,2,7,0.4)]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={`shrink-0 rounded-full px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-heading uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#C89B3C] to-[#E6C36A] text-[#2A040E] font-semibold'
                        : 'text-[#F4E3B2]/90 hover:text-[#FFF1B8] hover:bg-[#4A0716]/70'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Back to top button on bottom-left */}
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E6C36A]/65 bg-[#3D0614]/90 backdrop-blur-md text-[#F3D98B] shadow-[0_10px_28px_rgba(24,2,7,0.4)] hover:bg-[#5B0B1E] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
