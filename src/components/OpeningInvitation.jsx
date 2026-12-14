import { useEffect } from 'react'
import { motion } from 'motion/react'
import { Languages, Sparkles } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { CornerFiligree, FloralDivider, SacredKalashCrest } from './ornaments/SacredOrnaments.jsx'

export function OpeningInvitation({ onClose }) {
  const { lang, toggleLanguage, t } = useLanguage()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const blessings =
    lang === 'te' ? WEDDING_DATA.sacredTexts.blessingsTe : WEDDING_DATA.sacredTexts.blessingsEn

  return (
    <motion.div
      key="opening-invitation"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-invitation-title"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#3B0814]/92 px-4 py-6 backdrop-blur-sm"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,198,120,0.2)_0%,transparent_65%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="patrika-card relative mx-auto my-auto w-full max-w-xl rounded-2xl p-3 sm:p-4"
      >
        <div className="patrika-inner-frame relative rounded-xl px-5 py-8 text-center sm:px-10 sm:py-10">
          <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5" />
          <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5" />
          <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5" />
          <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5" />

          {/* Language Switch inside Opening Card */}
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.toggleAriaLabel}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B38]/60 bg-[#FBF7EE] px-3 py-1 text-xs font-semibold text-[#6B1224] transition-colors hover:bg-[#6B1224] hover:text-[#FBF7EE]"
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.toggleToLabel}</span>
            </button>
          </div>

          {/* Top Blessings */}
          <div
            className={`mb-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium tracking-wide text-[#7A2030] sm:text-sm ${
              lang === 'te' ? 'font-telugu' : 'font-editorial italic'
            }`}
          >
            {blessings.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>

          <SacredKalashCrest className="mx-auto mb-3 h-20 w-24 animate-gentle-float" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#946D1C]">
            {t.opening.badge}
          </p>

          <h2
            id="opening-invitation-title"
            className={`mt-2 text-2xl font-bold text-[#6B1224] sm:text-3xl ${
              lang === 'te' ? 'font-telugu' : 'font-display'
            }`}
          >
            {t.opening.title}
          </h2>

          <p
            className={`mt-2 text-xl font-semibold text-[#4B0A18] sm:text-2xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.opening.subtitle}
          </p>

          <FloralDivider className="my-5" />

          <p
            className={`mx-auto max-w-md text-sm leading-relaxed text-[#583938] sm:text-base ${
              lang === 'te' ? 'font-telugu leading-loose' : ''
            }`}
          >
            {t.opening.welcome}
          </p>

          <p
            className={`mt-4 inline-block rounded-full border border-[#C59B38]/55 bg-[#F5ECDA]/85 px-4 py-1.5 text-xs font-semibold text-[#6B1224] sm:text-sm ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            {t.opening.dateLine}
          </p>

          <div className="mt-7 flex flex-col items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#E5C678] bg-gradient-to-r from-[#6B1224] via-[#81172D] to-[#6B1224] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF7EE] shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B38] sm:text-base"
            >
              <Sparkles
                className="h-4 w-4 text-[#E5C678] transition-transform group-hover:rotate-12"
                aria-hidden="true"
              />
              <span className={lang === 'te' ? 'font-telugu' : ''}>{t.opening.openButton}</span>
            </motion.button>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer text-xs font-medium text-[#7B5A56] underline decoration-[#C59B38]/60 underline-offset-4 transition-colors hover:text-[#6B1224]"
            >
              {t.opening.skipButton}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
