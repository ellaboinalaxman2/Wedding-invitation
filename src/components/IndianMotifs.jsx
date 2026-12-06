import React from 'react'

/**
 * Reverent gold-line illustration of Lord Ganesha for the auspicious welcome screen.
 */
export function GaneshaEmblem({ className = 'w-28 h-28' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha Emblem"
    >
      <defs>
        <linearGradient id="goldGrad" x1="20" y1="15" x2="160" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B5" />
          <stop offset="45%" stopColor="#D8A742" />
          <stop offset="100%" stopColor="#9D6F1B" />
        </linearGradient>
        <radialGradient id="haloGrad" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#F3D98B" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#C89B3C" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#C89B3C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Aura */}
      <circle cx="90" cy="86" r="76" fill="url(#haloGrad)" />

      {/* Outer Sacred Mandala Ring */}
      <circle cx="90" cy="88" r="68" stroke="url(#goldGrad)" strokeWidth="1" strokeDasharray="3 4" opacity="0.65" />
      <circle cx="90" cy="88" r="60" stroke="url(#goldGrad)" strokeWidth="0.75" opacity="0.45" />

      {/* Crown / Mukut */}
      <path
        d="M72 48 C76 34, 83 28, 90 22 C97 28, 104 34, 108 48 Z"
        stroke="url(#goldGrad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="rgba(216,167,66,0.12)"
      />
      <path d="M68 50 H112" stroke="url(#goldGrad)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="90" cy="18" r="2.8" fill="#F3D98B" />
      <path d="M78 40 H102" stroke="url(#goldGrad)" strokeWidth="1.5" strokeLinecap="round" />

      {/* Tilak */}
      <path d="M84 56 C86 60, 94 60, 96 56" stroke="url(#goldGrad)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="90" cy="54" r="2" fill="#E6C36A" />

      {/* Left & Right Ears */}
      <path
        d="M68 58 C49 54, 41 72, 48 92 C53 102, 65 100, 69 90"
        stroke="url(#goldGrad)"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="rgba(216,167,66,0.08)"
      />
      <path
        d="M112 58 C131 54, 139 72, 132 92 C127 102, 115 100, 111 90"
        stroke="url(#goldGrad)"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="rgba(216,167,66,0.08)"
      />

      {/* Head & Trunk (Curving gracefully right/left) */}
      <path
        d="M68 56 C70 49, 110 49, 112 56 C115 68, 112 80, 103 86 C98 90, 96 96, 98 106 C100 116, 112 122, 121 116 C125 113, 125 106, 119 105 C114 104, 112 110, 116 113"
        stroke="url(#goldGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M68 56 C65 69, 68 82, 77 88 C84 93, 86 104, 88 114 C91 124, 104 131, 117 127"
        stroke="url(#goldGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <path d="M76 68 Q80 65 84 68" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
      <path d="M96 68 Q100 65 104 68" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />

      {/* Tusks */}
      <path d="M77 86 L72 95" stroke="url(#goldGrad)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M103 84 L106 89" stroke="url(#goldGrad)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Lotus Pedestal */}
      <path
        d="M54 142 C66 132, 78 134, 90 144 C102 134, 114 132, 126 142 C112 150, 68 150, 54 142 Z"
        stroke="url(#goldGrad)"
        strokeWidth="1.8"
        fill="rgba(216,167,66,0.12)"
      />
      <path
        d="M68 140 C75 129, 85 127, 90 135 C95 127, 105 129, 112 140"
        stroke="url(#goldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Intricate rotating mandala backdrop for hero and royal sections.
 */
export function MandalaBackdrop({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="165" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="95" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="55" stroke="currentColor" strokeWidth="0.7" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16
        return (
          <g key={i} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 12 C210 38, 210 56, 200 72 C190 56, 190 38, 200 12 Z"
              stroke="currentColor"
              strokeWidth="0.8"
              fill="currentColor"
              fillOpacity="0.04"
            />
            <path
              d="M200 72 C214 94, 214 114, 200 134 C186 114, 186 94, 200 72 Z"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <circle cx="200" cy="148" r="2.2" fill="currentColor" opacity="0.5" />
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Ornamental lotus divider placed between section titles and content.
 */
export function OrnamentalDivider({ dark = false, className = '' }) {
  const strokeColor = dark ? '#E6C36A' : '#B88424'
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className={`h-px w-14 sm:w-24 bg-gradient-to-r from-transparent ${
          dark ? 'to-[#E6C36A]/80' : 'to-[#B88424]/70'
        }`}
      />
      <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
        <path
          d="M23 3 C26 9, 26 14, 23 19 C20 14, 20 9, 23 3 Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          fill={strokeColor}
          fillOpacity="0.18"
        />
        <path
          d="M23 19 C17 15, 13 10, 11 6 C16 8, 20 12, 23 19 Z"
          stroke={strokeColor}
          strokeWidth="1.3"
        />
        <path
          d="M23 19 C29 15, 33 10, 35 6 C30 8, 26 12, 23 19 Z"
          stroke={strokeColor}
          strokeWidth="1.3"
        />
        <circle cx="5" cy="12" r="1.5" fill={strokeColor} />
        <circle cx="41" cy="12" r="1.5" fill={strokeColor} />
      </svg>
      <span
        className={`h-px w-14 sm:w-24 bg-gradient-to-l from-transparent ${
          dark ? 'to-[#E6C36A]/80' : 'to-[#B88424]/70'
        }`}
      />
    </div>
  )
}

/**
 * Corner floral & paisley filigree ornament for cards and photo frames.
 */
export function CornerFiligree({ className = 'w-10 h-10 text-[#C89B3C]' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M4 4 H56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 4 V56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 10 H36" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <path d="M10 10 V36" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <path
        d="M12 12 C22 12, 26 18, 22 24 C18 28, 12 22, 12 12 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="4" cy="4" r="2.5" fill="currentColor" />
      <circle cx="42" cy="10" r="1.5" fill="currentColor" />
      <circle cx="10" cy="42" r="1.5" fill="currentColor" />
    </svg>
  )
}

/**
 * Traditional Temple Toran (festive floral & mango-leaf arch) border.
 */
export function TempleToran({ className = 'w-full h-10 sm:h-12' }) {
  return (
    <svg
      viewBox="0 0 1200 64"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 12 }).map((_, i) => {
        const x = i * 100
        return (
          <g key={i} transform={`translate(${x}, 0)`}>
            <path
              d="M0 0 Q50 44 100 0"
              stroke="#E6C36A"
              strokeWidth="1.8"
              fill="rgba(200, 155, 60, 0.14)"
            />
            <path
              d="M12 0 Q50 34 88 0"
              stroke="#F7D9DC"
              strokeWidth="1"
              strokeDasharray="3 4"
              opacity="0.7"
            />
            <circle cx="50" cy="24" r="4.5" fill="#E6C36A" />
            <circle cx="50" cy="36" r="2.5" fill="#F7D9DC" />
            <circle cx="25" cy="14" r="2.5" fill="#D98A95" />
            <circle cx="75" cy="14" r="2.5" fill="#D98A95" />
          </g>
        )
      })}
    </svg>
  )
}
