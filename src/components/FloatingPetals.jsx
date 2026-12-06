import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

/**
 * Renders drifting gold sparkles and soft floral petals for festive Indian wedding ambiance.
 */
export default function FloatingPetals({ count = 18, variant = 'rich' }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const isPetal = i % 3 !== 0
      const left = ((i * 37 + 13) % 96) + 2
      const delay = (i * 0.7) % 8
      const duration = variant === 'rich' ? 9 + (i % 6) * 1.4 : 12 + (i % 5) * 2
      const size = isPetal ? 10 + (i % 4) * 4 : 4 + (i % 3) * 2
      const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)
      const palette = ['#F7D9DC', '#E8A5B0', '#F4C97A', '#E6C36A']
      const color = isPetal ? palette[i % palette.length] : '#F3D98B'
      return { id: i, isPetal, left, delay, duration, size, drift, color }
    })
  }, [count, variant])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '-8vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '108vh',
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            opacity: [0, variant === 'rich' ? 0.85 : 0.45, variant === 'rich' ? 0.75 : 0.35, 0],
            rotate: p.isPetal ? [0, 140, 290, 360] : 0,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            width: p.size,
            height: p.isPetal ? p.size * 1.35 : p.size,
            willChange: 'transform, opacity',
          }}
        >
          {p.isPetal ? (
            <svg viewBox="0 0 20 26" className="w-full h-full drop-shadow-sm">
              <path
                d="M10 1 C16 6, 19 14, 15 21 C12 25, 8 25, 5 21 C1 14, 4 6, 10 1 Z"
                fill={p.color}
                fillOpacity="0.82"
              />
            </svg>
          ) : (
            <span
              className="block w-full h-full rounded-full"
              style={{
                backgroundColor: p.color,
                boxShadow: '0 0 8px rgba(243, 217, 139, 0.8)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}
