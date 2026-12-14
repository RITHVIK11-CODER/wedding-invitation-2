import { motion } from 'motion/react'

export function CornerFiligree({ position = 'top-left', className = '' }) {
  const rotationMap = {
    'top-left': 'rotate(0)',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  }

  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`pointer-events-none h-12 w-12 sm:h-14 sm:w-14 text-[#C59B38] ${className}`}
      style={{ transform: rotationMap[position] || 'rotate(0)' }}
    >
      <path
        d="M6 74V14C6 9.6 9.6 6 14 6h60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.75"
      />
      <path
        d="M13 64V18c0-2.8 2.2-5 5-5h46"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M15 28c0-7.2 5.8-13 13-13 0 7.2-5.8 13-13 13z"
        fill="currentColor"
        opacity="0.22"
      />
      <circle cx="16" cy="16" r="2.8" fill="currentColor" opacity="0.85" />
      <circle cx="34" cy="16" r="1.6" fill="currentColor" opacity="0.6" />
      <circle cx="16" cy="34" r="1.6" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

export function FloralDivider({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.72 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#C59B38]/75" />
      <svg viewBox="0 0 48 24" className="h-5 w-10 text-[#C59B38]">
        <path
          d="M24 3c2.5 3.6 2.5 7.4 0 11-2.5-3.6-2.5-7.4 0-11z"
          fill="#6B1224"
          opacity="0.85"
        />
        <path
          d="M24 14c4.2-2.6 8.2-2 11 1.2-3.5 2.4-7.5 2-11-1.2zM24 14c-4.2-2.6-8.2-2-11 1.2 3.5 2.4 7.5 2 11-1.2z"
          fill="currentColor"
          opacity="0.85"
        />
        <circle cx="24" cy="15" r="2" fill="currentColor" />
        <circle cx="7" cy="12" r="1.5" fill="currentColor" opacity="0.65" />
        <circle cx="41" cy="12" r="1.5" fill="currentColor" opacity="0.65" />
      </svg>
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#C59B38]/75" />
    </motion.div>
  )
}

export function MangoToranamBorder({ className = '' }) {
  const items = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <svg
      viewBox="0 0 640 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`w-full h-8 sm:h-10 ${className}`}
    >
      <line x1="0" y1="5" x2="640" y2="5" stroke="#C59B38" strokeWidth="1.6" opacity="0.7" />
      {items.map((idx) => {
        const x = 40 + idx * 80
        return (
          <g key={idx} transform={`translate(${x}, 5)`}>
            <path
              d="M-40 0 Q0 20 40 0"
              fill="none"
              stroke="#C59B38"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <path
              d="M0 10 C6 18, 5 28, 0 34 C-5 28, -6 18, 0 10 Z"
              fill="#2D5A3D"
              opacity="0.78"
            />
            <path
              d="M-20 7 C-16 14, -17 22, -21 26 C-25 21, -25 14, -20 7 Z"
              fill="#3A6E4C"
              opacity="0.65"
            />
            <path
              d="M20 7 C24 14, 23 22, 19 26 C15 21, 15 14, 20 7 Z"
              fill="#3A6E4C"
              opacity="0.65"
            />
            <circle cx="0" cy="10" r="4" fill="#D99B26" />
            <circle cx="0" cy="10" r="1.7" fill="#6B1224" />
          </g>
        )
      })}
    </svg>
  )
}

export function SacredKalashCrest({ className = '' }) {
  return (
    <svg viewBox="0 0 120 88" aria-hidden="true" className={className}>
      {/* Halo */}
      <circle
        cx="60"
        cy="44"
        r="38"
        fill="none"
        stroke="#C59B38"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      {/* Mango leaves */}
      <path d="M60 12 C67 21, 66 29, 60 35 C54 29, 53 21, 60 12 Z" fill="#2D5A3D" opacity="0.85" />
      <path d="M44 19 C53 23, 55 30, 52 36 C45 33, 42 26, 44 19 Z" fill="#3B6E4C" opacity="0.8" />
      <path d="M76 19 C67 23, 65 30, 68 36 C75 33, 78 26, 76 19 Z" fill="#3B6E4C" opacity="0.8" />
      {/* Coconut */}
      <ellipse cx="60" cy="36" rx="9" ry="7.5" fill="#7A4B2A" />
      {/* Kalash pot */}
      <path
        d="M46 43 H74 C76 50, 79 59, 73 68 C69 73, 51 73, 47 68 C41 59, 44 50, 46 43 Z"
        fill="#C59B38"
        stroke="#6B1224"
        strokeWidth="1.4"
      />
      <rect x="44" y="40" width="32" height="4" rx="2" fill="#E4C16B" stroke="#6B1224" strokeWidth="1.1" />
      {/* Sacred bindi / swastika dot motif */}
      <circle cx="60" cy="57" r="3.5" fill="#6B1224" />
      <circle cx="60" cy="57" r="1.4" fill="#FBF7EE" />
      {/* Base */}
      <path d="M48 72 H72 L75 77 H45 Z" fill="#6B1224" opacity="0.88" />
    </svg>
  )
}

export function MandapamIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 140 108" aria-hidden="true" className={className}>
      {/* Temple Dome */}
      <path
        d="M70 8 L96 28 H44 Z"
        fill="#6B1224"
        stroke="#C59B38"
        strokeWidth="1.6"
      />
      <circle cx="70" cy="6" r="2.6" fill="#C59B38" />
      {/* Toranam Top Beam */}
      <rect x="26" y="28" width="88" height="7" rx="2" fill="#C59B38" />
      {/* Pillars */}
      <rect x="31" y="35" width="7" height="58" fill="#8A1C33" stroke="#C59B38" strokeWidth="1" />
      <rect x="102" y="35" width="7" height="58" fill="#8A1C33" stroke="#C59B38" strokeWidth="1" />
      {/* Draped Garlands */}
      <path d="M38 35 Q70 50 102 35" fill="none" stroke="#D99B26" strokeWidth="2.5" />
      <path d="M38 35 Q54 45 70 35 Q86 45 102 35" fill="none" stroke="#2D5A3D" strokeWidth="1.5" />
      {/* Sacred Fire / Homam */}
      <path d="M62 84 H78 L75 91 H65 Z" fill="#6B1224" />
      <path d="M70 68 C74 74, 73 80, 70 83 C67 80, 66 74, 70 68 Z" fill="#D97724" />
      <path d="M70 73 C72 76, 72 80, 70 82 C68 80, 68 76, 70 73 Z" fill="#F6D365" />
      {/* Base Platform */}
      <rect x="22" y="92" width="96" height="6" rx="2" fill="#C59B38" opacity="0.85" />
    </svg>
  )
}
