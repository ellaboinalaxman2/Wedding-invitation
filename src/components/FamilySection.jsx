import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { CornerFiligree, OrnamentalDivider } from './IndianMotifs'

export default function FamilySection() {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true)
    }
  }, [])
  return (
    <section
      id="family-invitation"
      className="relative bg-ivory-silk py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.26em] text-[#8E1B35]">
            A Heartfelt Welcome
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A0716] leading-tight">
            With Love and Blessings from Our Family
          </h2>
          <OrnamentalDivider className="my-5" />
        </motion.div>

        {/* Large ornate golden-framed family portrait */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="mt-8 sm:mt-12 relative rounded-3xl p-3 sm:p-5 bg-gradient-to-br from-[#F3D98B] via-[#B88424] to-[#E6C36A] shadow-[0_24px_65px_rgba(74,7,22,0.2)]"
        >
          {/* Inner velvet maroon matting */}
          <div className="relative rounded-2xl p-2 sm:p-3 bg-[#3D0614] border border-[#FFF1B8]/50">
            {/* Corner ornaments */}
            <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-8 h-8 sm:w-10 sm:h-10 text-[#E6C36A] z-10" />
            <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-8 h-8 sm:w-10 sm:h-10 text-[#E6C36A] rotate-90 z-10" />
            <CornerFiligree className="pointer-events-none absolute bottom-2 left-2 w-8 h-8 sm:w-10 sm:h-10 text-[#E6C36A] -rotate-90 z-10" />
            <CornerFiligree className="pointer-events-none absolute bottom-2 right-2 w-8 h-8 sm:w-10 sm:h-10 text-[#E6C36A] rotate-180 z-10" />

            {/* Native 16:9 container to preserve the entire unmodified family portrait */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#25030C]">
              {!loaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#4A0716] via-[#6B0F24] to-[#3D0614]" />
              )}
              <img
                ref={imgRef}
                src="/images/family.jpg"
                alt="Complete family photograph welcoming guests to Ravinder and Sravanthi's wedding"
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setLoaded(true)}
                className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
                  loaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        </motion.div>

        {/* Emotional family invitation message */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-9 sm:mt-11 max-w-3xl mx-auto text-center"
        >
          <p className="font-serif italic text-xl sm:text-2xl text-[#3D0614] leading-relaxed">
            “A wedding is not only the union of two souls, but the joyous celebration of families coming together in love, gratitude, and tradition. From the bottom of our hearts, we warmly invite you and your family to join us, share in our happiness, and shower your precious blessings upon{' '}
            <span className="font-semibold not-italic text-[#6B0F24]">Chi. Ravinder Mudiraj</span> and{' '}
            <span className="font-semibold not-italic text-[#6B0F24]">Chi. La.Sou. Sravanthi</span>{' '}
            as they begin their sacred journey together.”
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-heading uppercase tracking-[0.22em] text-[#8E1B35]">
            <Heart className="w-3.5 h-3.5 fill-[#8E1B35]" />
            <span>Warm Regards, Mudiraj Family</span>
            <Heart className="w-3.5 h-3.5 fill-[#8E1B35]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
