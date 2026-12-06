import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, MapPin, Navigation } from 'lucide-react'
import { CornerFiligree, OrnamentalDivider } from './IndianMotifs'
import { copyToClipboard } from '../utils/clipboard'

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/M11h9V3kqSFcCcbQ6'
const FULL_ADDRESS =
  'S.L.N. Function Hall, Beside Kasthurba School, Jangaon Road, Palakurthy, Jangaon District, Telangana, India'

export default function VenueSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(FULL_ADDRESS)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }
  return (
    <section
      id="venue"
      className="relative bg-royal-pattern text-[#FBF6EE] py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/60 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F3D98B]">
            Wedding Venue
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient">
            Where We Celebrate
          </h2>
          <OrnamentalDivider dark className="my-5" />
        </motion.div>

        {/* Location Card + Illustrated Map Visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch"
        >
          {/* Address Card */}
          <div className="lg:col-span-6 relative rounded-3xl border border-[#C89B3C]/55 bg-gradient-to-b from-[#550A1B]/90 to-[#2A040E]/95 p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col justify-between">
            <CornerFiligree className="pointer-events-none absolute top-3 left-3 w-8 h-8 text-[#E6C36A]/75" />
            <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 text-[#E6C36A]/75 rotate-180" />

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C36A]/45 bg-[#3D0614]/80 px-4 py-1.5 text-xs font-heading uppercase tracking-[0.2em] text-[#F3D98B]">
                <MapPin className="w-3.5 h-3.5 text-[#E6C36A]" />
                Ceremony Location
              </div>

              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#FFF1B8]">
                S.L.N. Function Hall
              </h3>

              <address className="mt-4 not-italic font-serif text-xl sm:text-2xl leading-relaxed text-[#F4E3B2]/95 space-y-1">
                <p>Beside Kasthurba School,</p>
                <p>Jangaon Road, Palakurthy,</p>
                <p>Jangaon District, Telangana, India.</p>
              </address>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C89B3C]/25 space-y-4">
              <p className="text-sm text-[#F7D9DC]/85">
                Lunch follows the wedding ceremony.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E6C36A]/80 bg-gradient-to-r from-[#C89B3C] via-[#E6C36A] to-[#C89B3C] px-6 py-3 text-sm font-heading font-semibold uppercase tracking-[0.14em] text-[#2A040E] shadow-[0_10px_28px_rgba(200,155,60,0.35)] hover:brightness-110 transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#E6C36A]/45 bg-[#3D0614]/80 px-5 py-3 text-xs sm:text-sm font-heading uppercase tracking-[0.12em] text-[#F4E3B2] hover:bg-[#5B0B1E] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#E6C36A]" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#E6C36A]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Stylized Map-Style Visual */}
          <div className="lg:col-span-6 relative rounded-3xl border border-[#C89B3C]/55 bg-[#24030B] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] min-h-[290px] sm:min-h-[340px] flex items-center justify-center">
            {/* Architectural map SVG */}
            <svg
              viewBox="0 0 600 420"
              className="w-full h-full object-cover"
              role="img"
              aria-label="Stylized map to S.L.N. Function Hall on Jangaon Road, Palakurthy"
            >
              <defs>
                <radialGradient id="mapGlow" cx="55%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="#C89B3C" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#24030B" stopOpacity="0" />
                </radialGradient>
                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C89B3C" strokeWidth="0.4" strokeOpacity="0.16" />
                </pattern>
              </defs>

              <rect width="600" height="420" fill="#2A040E" />
              <rect width="600" height="420" fill="url(#mapGrid)" />
              <rect width="600" height="420" fill="url(#mapGlow)" />

              {/* Decorative town contour blocks */}
              <rect x="65" y="65" width="120" height="75" rx="10" fill="#4A0716" fillOpacity="0.55" stroke="#C89B3C" strokeOpacity="0.22" />
              <rect x="405" y="75" width="130" height="85" rx="10" fill="#4A0716" fillOpacity="0.55" stroke="#C89B3C" strokeOpacity="0.22" />
              <rect x="80" y="255" width="145" height="90" rx="10" fill="#4A0716" fillOpacity="0.55" stroke="#C89B3C" strokeOpacity="0.22" />
              <rect x="380" y="255" width="145" height="90" rx="10" fill="#4A0716" fillOpacity="0.55" stroke="#C89B3C" strokeOpacity="0.22" />

              {/* Secondary Roads */}
              <path d="M 225 0 L 225 420" stroke="#C89B3C" strokeWidth="4" strokeOpacity="0.18" />
              <path d="M 0 310 Q 300 285 600 325" stroke="#C89B3C" strokeWidth="4" strokeOpacity="0.18" fill="none" />

              {/* Main Highway: Jangaon Road */}
              <path
                d="M 20 215 Q 240 190 580 185"
                stroke="#E6C36A"
                strokeWidth="12"
                strokeOpacity="0.25"
                fill="none"
              />
              <path
                d="M 20 215 Q 240 190 580 185"
                stroke="#F3D98B"
                strokeWidth="2.2"
                strokeDasharray="10 8"
                strokeOpacity="0.85"
                fill="none"
              />

              {/* Road label */}
              <g transform="translate(115, 198) rotate(-4)">
                <rect x="-56" y="-12" width="112" height="22" rx="11" fill="#24030B" stroke="#C89B3C" strokeOpacity="0.6" />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#F3D98B"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="1.2"
                >
                  JANGAON ROAD
                </text>
              </g>

              {/* Landmark: Kasthurba School */}
              <g transform="translate(225, 128)">
                <circle cx="0" cy="0" r="7" fill="#5D0E22" stroke="#F7D9DC" strokeWidth="1.8" />
                <rect x="-66" y="-34" width="132" height="22" rx="6" fill="#3D0614" stroke="#F7D9DC" strokeOpacity="0.45" />
                <text
                  x="0"
                  y="-19"
                  textAnchor="middle"
                  fill="#F7D9DC"
                  fontSize="10.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Kasthurba School
                </text>
              </g>

              {/* Main Destination Pin: S.L.N. Function Hall */}
              <g transform="translate(345, 175)">
                <circle cx="0" cy="0" r="34" fill="#E6C36A" fillOpacity="0.14">
                  <animate attributeName="r" values="24;42;24" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.35;0.05;0.35" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="18" fill="#E6C36A" fillOpacity="0.22" />
                {/* Pin shape */}
                <path
                  d="M0 -42 C-15 -42, -26 -30, -26 -16 C-26 3, 0 22, 0 22 C0 22, 26 3, 26 -16 C26 -30, 15 -42, 0 -42 Z"
                  fill="#E6C36A"
                  stroke="#2A040E"
                  strokeWidth="2.5"
                />
                <circle cx="0" cy="-17" r="8" fill="#4A0716" />

                {/* Venue badge */}
                <rect x="-92" y="30" width="184" height="44" rx="10" fill="#2A040E" stroke="#E6C36A" strokeWidth="1.2" />
                <text
                  x="0"
                  y="49"
                  textAnchor="middle"
                  fill="#FFF1B8"
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="Cinzel, Georgia, serif"
                >
                  S.L.N. Function Hall
                </text>
                <text
                  x="0"
                  y="65"
                  textAnchor="middle"
                  fill="#F4E3B2"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Palakurthy, Jangaon Dist.
                </text>
              </g>

              {/* Compass Rose */}
              <g transform="translate(540, 62)" opacity="0.75">
                <circle cx="0" cy="0" r="18" stroke="#C89B3C" strokeWidth="1" fill="#2A040E" />
                <path d="M0 -13 L3 0 L0 13 L-3 0 Z" fill="#E6C36A" />
                <text x="0" y="-22" textAnchor="middle" fill="#F3D98B" fontSize="9" fontFamily="Cinzel, serif">
                  N
                </text>
              </g>
            </svg>

            {/* Quick open map overlay link */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#2A040E]/90 border border-[#E6C36A]/55 px-3.5 py-1.5 text-xs font-medium text-[#F4E3B2] hover:bg-[#4A0716] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E6C36A]" />
              Open in Google Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
