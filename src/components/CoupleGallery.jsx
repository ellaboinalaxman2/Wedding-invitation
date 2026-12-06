import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react'
import { CornerFiligree, OrnamentalDivider } from './IndianMotifs'

const COUPLE_PHOTOS = [
  {
    src: '/images/couple1.jpg',
    alt: 'Ravinder and Sravanthi holding hands in traditional attire',
    caption: 'A Promise of Forever',
    objectPosition: '50% 30%',
  },
  {
    src: '/images/couple2.jpg',
    alt: 'Ravinder and Sravanthi smiling together in engagement celebration',
    caption: 'Radiant Together',
    objectPosition: '50% 14%',
  },
  {
    src: '/images/couple3.jpg',
    alt: 'Ravinder and Sravanthi portrait under golden floral drapes',
    caption: 'Blessed Beginnings',
    objectPosition: '50% 42%',
  },
]

function GalleryCard({ photo, index, onSelect }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: index * 0.14 }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onSelect(index)}
        aria-label={`View ${photo.caption} in full screen`}
        className="relative w-full text-left rounded-t-[140px] rounded-b-3xl p-2.5 sm:p-3 bg-gradient-to-b from-[#E6C36A]/45 via-[#C89B3C]/30 to-[#E6C36A]/55 shadow-[0_18px_45px_rgba(74,7,22,0.14)] border border-[#C89B3C]/60 transition-transform duration-500 hover:-translate-y-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E1B35]"
      >
        {/* Inner luxury border */}
        <div className="relative overflow-hidden rounded-t-[130px] rounded-b-2xl bg-[#3D0614] border border-[#F3D98B]/50">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#4A0716] via-[#6B0F24] to-[#3D0614]" />
          )}

          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              ref={imgRef}
              src={photo.src}
              alt={photo.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
              style={{ objectPosition: photo.objectPosition }}
              className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.05] ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          {/* Subtle bottom gradient overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#25030C]/90 via-[#25030C]/35 to-transparent" />

          {/* Caption & tap-to-zoom hint */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between text-[#FBF6EE]">
            <div>
              <p className="font-serif italic text-lg sm:text-xl text-[#F4E3B2] flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#E6C36A] fill-[#E6C36A]/60" />
                {photo.caption}
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FBF6EE]/15 backdrop-blur-sm border border-[#E6C36A]/50 text-[#F3D98B] transition-transform duration-300 group-hover:scale-110">
              <Expand className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Bottom filigree corners */}
        <CornerFiligree className="pointer-events-none absolute bottom-1.5 left-1.5 w-7 h-7 text-[#C89B3C]/70 -rotate-90" />
        <CornerFiligree className="pointer-events-none absolute bottom-1.5 right-1.5 w-7 h-7 text-[#C89B3C]/70 rotate-180" />
      </button>
    </motion.div>
  )
}

export default function CoupleGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const touchStartX = useRef(null)

  const closeLightbox = useCallback(() => setSelectedIndex(null), [])

  const showPrev = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((prev) => (prev === 0 ? COUPLE_PHOTOS.length - 1 : prev - 1))
  }, [])

  const showNext = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((prev) => (prev === COUPLE_PHOTOS.length - 1 ? 0 : prev + 1))
  }, [])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const endX = e.changedTouches[0]?.clientX ?? null
    if (endX === null) return
    const delta = endX - touchStartX.current
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev()
      else showNext()
    }
    touchStartX.current = null
  }

  useEffect(() => {
    if (selectedIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [selectedIndex, closeLightbox, showPrev, showNext])

  return (
    <section
      id="couple-gallery"
      className="relative bg-ivory-silk py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.26em] text-[#8E1B35]">
            Cherished Moments
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A0716]">
            The Bride &amp; Groom
          </h2>
          <OrnamentalDivider className="my-5" />
          <p className="font-serif italic text-lg sm:text-xl text-[#5D2430]">
            Captured glances, timeless smiles, and the joyful prelude to our sacred union.
          </p>
        </motion.div>

        {/* 3-card cinematic photo gallery */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 items-stretch max-w-sm mx-auto md:max-w-none">
          {COUPLE_PHOTOS.map((photo, index) => (
            <GalleryCard key={photo.src} photo={photo} index={index} onSelect={setSelectedIndex} />
          ))}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm text-[#6B0F24]/70 font-medium">
          Tap any photograph to view in full screen
        </p>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#180207]/95 backdrop-blur-md p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Couple photo lightbox"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close full-screen photo"
              className="absolute top-4 right-4 z-50 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#3D0614]/80 border border-[#E6C36A]/50 text-[#F4E3B2] hover:bg-[#6B0F24] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous button */}
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-50 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#3D0614]/75 border border-[#E6C36A]/45 text-[#F4E3B2] hover:bg-[#6B0F24] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-50 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#3D0614]/75 border border-[#E6C36A]/45 text-[#F4E3B2] hover:bg-[#6B0F24] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Uncropped image container */}
            <motion.div
              key={COUPLE_PHOTOS[selectedIndex].src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-[92vw] max-h-[90vh]"
            >
              <img
                src={COUPLE_PHOTOS[selectedIndex].src}
                alt={COUPLE_PHOTOS[selectedIndex].alt}
                className="max-h-[78vh] max-w-[88vw] w-auto h-auto object-contain rounded-xl border border-[#C89B3C]/60 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
              />
              <div className="mt-4 text-center">
                <p className="font-serif italic text-xl text-[#F4E3B2]">
                  {COUPLE_PHOTOS[selectedIndex].caption}
                </p>
                <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#E6C36A]/75">
                  {selectedIndex + 1} / {COUPLE_PHOTOS.length}
                  <span className="sm:hidden"> • Swipe to browse</span>
                  <span className="hidden sm:inline"> • Use arrow keys or click arrows</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
