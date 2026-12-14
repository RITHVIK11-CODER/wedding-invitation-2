import { useState } from 'react'
import { motion } from 'motion/react'
import { CalendarDays, CalendarPlus, Check, Clock, Download, Sparkles, Star, Utensils } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar.js'
import { CornerFiligree, FloralDivider, MandapamIllustration } from './ornaments/SacredOrnaments.jsx'

export function WeddingDetailsSection() {
  const { lang, t } = useLanguage()
  const [icsDownloaded, setIcsDownloaded] = useState(false)

  const detailItems = [
    {
      icon: CalendarDays,
      label: t.details.dateLabel,
      value: lang === 'te' ? WEDDING_DATA.ceremony.dateTe : WEDDING_DATA.ceremony.dateEn,
    },
    {
      icon: Clock,
      label: t.details.timeLabel,
      value: lang === 'te' ? WEDDING_DATA.ceremony.timeTe : WEDDING_DATA.ceremony.timeEn,
    },
    {
      icon: Star,
      label: t.details.nakshatraLabel,
      value: lang === 'te' ? WEDDING_DATA.ceremony.nakshatraTe : WEDDING_DATA.ceremony.nakshatraEn,
    },
    {
      icon: Sparkles,
      label: t.details.lagnamLabel,
      value: lang === 'te' ? WEDDING_DATA.ceremony.lagnamTe : WEDDING_DATA.ceremony.lagnamEn,
    },
  ]

  const googleCalendarHref = getGoogleCalendarUrl(t, lang)

  const handleDownloadIcs = () => {
    const ok = downloadIcsFile(t, lang)
    if (ok) {
      setIcsDownloaded(true)
      window.setTimeout(() => setIcsDownloaded(false), 3000)
    }
  }

  return (
    <section id="muhurtham" className="scroll-mt-6 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p
            className={`text-xs font-semibold uppercase tracking-[0.22em] text-[#946D1C] ${
              lang === 'te' ? 'font-telugu normal-case tracking-normal text-sm' : ''
            }`}
          >
            {t.details.eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold text-[#6B1224] sm:text-4xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.details.title}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-xl text-sm text-[#644644] sm:text-base ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            {t.details.subtitle}
          </p>
          <FloralDivider className="mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="patrika-card relative mt-10 rounded-2xl p-2.5 sm:p-4"
        >
          <div className="patrika-inner-frame relative rounded-xl px-5 py-8 sm:px-10 sm:py-10">
            <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 opacity-80" />
            <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 opacity-80" />
            <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 opacity-80" />
            <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 opacity-80" />

            <div className="flex flex-col items-center text-center">
              <MandapamIllustration className="h-24 w-32" />
              <h3
                className={`mt-2 text-2xl font-bold text-[#6B1224] sm:text-3xl ${
                  lang === 'te' ? 'font-telugu' : 'font-display'
                }`}
              >
                {t.details.ceremonyTitle}
              </h3>
              <p
                className={`mt-2 rounded-full border border-[#C59B38]/55 bg-[#F5ECDA]/85 px-4 py-1 text-xs font-medium text-[#6B1224] sm:text-sm ${
                  lang === 'te' ? 'font-telugu' : ''
                }`}
              >
                {t.details.panchangamLabel}:{' '}
                <span className="font-telugu font-semibold">{WEDDING_DATA.ceremony.panchangamTe}</span>
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {detailItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-xl border border-[#C59B38]/45 bg-white/80 p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#6B1224] text-[#F1D78A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p
                        className={`text-xs font-semibold text-[#8C621B] ${
                          lang === 'te' ? 'font-telugu' : 'uppercase tracking-wider'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 text-base font-bold text-[#4B0A18] sm:text-lg ${
                          lang === 'te' ? 'font-telugu' : ''
                        }`}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Lunch Note (from invitation card) */}
            <div className="mt-5 flex flex-col items-center justify-center gap-2 rounded-xl border border-[#C59B38]/45 bg-[#F5ECDA]/70 px-5 py-4 text-center sm:flex-row sm:gap-4">
              <Utensils className="h-5 w-5 shrink-0 text-[#6B1224]" aria-hidden="true" />
              <div>
                <span
                  className={`text-sm font-bold text-[#6B1224] sm:text-base ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  {t.details.lunchLabel}: {t.details.lunchValue}
                </span>
                <span
                  className={`block text-xs text-[#644644] sm:ml-2 sm:inline ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  ({t.details.lunchSubnote})
                </span>
              </div>
            </div>

            {/* Calendar Actions */}
            <div className="mt-8 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={googleCalendarHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6B1224] px-5 py-3 text-sm font-semibold text-[#FBF7EE] shadow-md transition-all hover:bg-[#530C1B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224]"
                >
                  <CalendarPlus className="h-4 w-4 text-[#E5C678]" aria-hidden="true" />
                  <span className={lang === 'te' ? 'font-telugu' : ''}>
                    {t.details.googleCalendarBtn}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#6B1224]/35 bg-white/90 px-5 py-3 text-sm font-semibold text-[#6B1224] shadow-sm transition-all hover:border-[#6B1224] hover:bg-[#F5ECDA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224]"
                >
                  {icsDownloaded ? (
                    <Check className="h-4 w-4 text-[#2D5A3D]" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4 text-[#946D1C]" aria-hidden="true" />
                  )}
                  <span className={lang === 'te' ? 'font-telugu' : ''}>
                    {icsDownloaded ? t.details.icsDownloaded : t.details.icsDownloadBtn}
                  </span>
                </button>
              </div>
              <p className={`mt-3 text-xs text-[#7B5A56] ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t.details.calendarNote}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
