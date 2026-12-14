import { Languages } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'

export function FloatingLanguageToggle() {
  const { toggleLanguage, t } = useLanguage()

  return (
    <div className="fixed right-3 top-3 z-40 sm:right-5 sm:top-5">
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={t.toggleAriaLabel}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B38]/80 bg-[#FBF7EE]/92 px-3.5 py-1.5 text-xs font-semibold text-[#6B1224] shadow-[0_8px_24px_-8px_rgba(75,10,24,0.35)] backdrop-blur-md transition-all hover:border-[#6B1224] hover:bg-[#6B1224] hover:text-[#FBF7EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224] sm:px-4 sm:py-2 sm:text-sm"
      >
        <Languages className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        <span>{t.toggleToLabel}</span>
      </button>
    </div>
  )
}
