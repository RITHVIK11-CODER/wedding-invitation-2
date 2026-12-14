import { Languages } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.js'

export function Header() {
  const { lang, toggleLanguage, t } = useLanguage()

  const navLinks = [
    { href: '#couple', label: t.nav.couple },
    { href: '#muhurtham', label: t.nav.muhurtham },
    { href: '#venue', label: t.nav.venue },
    { href: '#family', label: t.nav.family },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-[#C59B38]/30 bg-[#FBF7EE]/92 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#6B1224] focus:px-3 focus:py-2 focus:text-sm focus:text-[#FBF7EE]"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#6B1224] transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C59B38]/70 bg-[#6B1224] text-xs font-semibold tracking-wider text-[#F1D78A] shadow-sm">
            {lang === 'te' ? 'అ•ని' : 'A&N'}
          </span>
          <span
            className={`text-sm font-semibold tracking-wide sm:text-base ${
              lang === 'te' ? 'font-telugu' : 'font-display'
            }`}
          >
            {t.nav.monogram}
          </span>
        </a>

        <nav aria-label="Section navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium text-[#5A2D2E] transition-colors hover:text-[#6B1224] ${
                lang === 'te' ? 'font-telugu' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={t.toggleAriaLabel}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C59B38]/75 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#6B1224] shadow-sm transition-all hover:border-[#6B1224] hover:bg-[#6B1224] hover:text-[#FBF7EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224] sm:text-sm"
        >
          <Languages className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.toggleToLabel}</span>
        </button>
      </div>
    </header>
  )
}
