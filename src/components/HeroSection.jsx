import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, MapPin } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useCountdown } from '../hooks/useCountdown.js'
import { useLanguage } from '../hooks/useLanguage.js'
import {
  CornerFiligree,
  FloralDivider,
  MangoToranamBorder,
  SacredKalashCrest,
} from './ornaments/SacredOrnaments.jsx'

gsap.registerPlugin(ScrollTrigger)

function padTwo(num) {
  return String(num).padStart(2, '0')
}

export function HeroSection() {
  const { lang, t } = useLanguage()
  const countdown = useCountdown(WEDDING_DATA.isoStart)
  const sectionRef = useRef(null)
  const auraRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !sectionRef.current || !auraRef.current) {
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.to(auraRef.current, {
        y: 60,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const blessings =
    lang === 'te' ? WEDDING_DATA.sacredTexts.blessingsTe : WEDDING_DATA.sacredTexts.blessingsEn
  const groom = WEDDING_DATA.couple.groom[lang]
  const bride = WEDDING_DATA.couple.bride[lang]
  const groomAlt = WEDDING_DATA.couple.groom[lang === 'en' ? 'te' : 'en']
  const brideAlt = WEDDING_DATA.couple.bride[lang === 'en' ? 'te' : 'en']
  const heroPhoto = WEDDING_DATA.photos[0]

  const countdownItems = [
    { key: 'days', value: padTwo(countdown.days), label: t.hero.countdownUnits.days },
    { key: 'hours', value: padTwo(countdown.hours), label: t.hero.countdownUnits.hours },
    { key: 'minutes', value: padTwo(countdown.minutes), label: t.hero.countdownUnits.minutes },
    { key: 'seconds', value: padTwo(countdown.seconds), label: t.hero.countdownUnits.seconds },
  ]

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden px-4 pb-12 pt-14 sm:px-6 sm:pb-16 sm:pt-12"
    >
      {/* Subtle Parallax Golden Ambient Glow */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(197, 155, 56, 0.2) 0%, rgba(107, 18, 36, 0.04) 44%, transparent 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="patrika-card relative overflow-hidden rounded-2xl p-3 sm:p-5">
          {/* Traditional Mango Leaf Toranam along top */}
          <div className="-mx-3 -mt-3 mb-3 sm:-mx-5 sm:-mt-5 sm:mb-4">
            <MangoToranamBorder />
          </div>

          <div className="patrika-inner-frame relative rounded-xl px-5 py-8 text-center sm:px-10 sm:py-12">
            <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5" />
            <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5" />
            <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5" />
            <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5" />

            {/* Top Sacred Blessings */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-semibold tracking-wide text-[#7A2030] sm:text-sm ${
                lang === 'te' ? 'font-telugu' : 'font-editorial italic'
              }`}
            >
              {blessings.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.06 }}
            >
              <SacredKalashCrest className="mx-auto mt-4 h-20 w-28 animate-gentle-float sm:h-24 sm:w-32" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className={`mt-2 text-sm font-semibold tracking-wider text-[#8A1C33] sm:text-base ${
                lang === 'te' ? 'font-telugu' : 'font-display uppercase'
              }`}
            >
              {t.hero.familyBanner}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className={`mt-1.5 text-xs text-[#6B4A48] sm:text-sm ${
                lang === 'te' ? 'font-telugu' : 'italic'
              }`}
            >
              {t.hero.ancestralNote}
            </motion.p>

            <FloralDivider className="my-5" />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className={`mx-auto max-w-xl text-sm leading-relaxed text-[#573837] sm:text-base ${
                lang === 'te' ? 'font-telugu leading-loose' : 'font-editorial text-lg sm:text-xl italic'
              }`}
            >
              {t.hero.solicitLine}
            </motion.p>

            {/* Couple Names Hero Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22 }}
              className="mt-7 space-y-3"
            >
              <div>
                <p
                  className={`text-xs font-medium text-[#8C621B] sm:text-sm ${
                    lang === 'te' ? 'font-telugu' : 'uppercase tracking-[0.2em]'
                  }`}
                >
                  {groom.relation}
                </p>
                <h1
                  className={`mt-1 text-3xl font-bold leading-tight text-[#6B1224] sm:text-5xl ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial'
                  }`}
                >
                  <span className="mr-2 text-xl font-medium text-[#946D1C] sm:text-3xl">
                    {groom.honorific}
                  </span>
                  {groom.name}
                </h1>
                <p
                  className={`mt-1 text-sm text-[#7B5A56] ${
                    lang === 'en' ? 'font-telugu' : 'font-editorial italic'
                  }`}
                >
                  {groomAlt.honorific} {groomAlt.name}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 py-1">
                <span className="h-px w-10 bg-[#C59B38]/65" />
                <span
                  className={`rounded-full border border-[#C59B38]/60 bg-[#6B1224] px-4 py-1 text-xs font-semibold tracking-widest text-[#F4D98D] shadow-sm ${
                    lang === 'te' ? 'font-telugu tracking-normal' : 'uppercase'
                  }`}
                >
                  {t.hero.weds}
                </span>
                <span className="h-px w-10 bg-[#C59B38]/65" />
              </div>

              <div>
                <h2
                  className={`text-3xl font-bold leading-tight text-[#6B1224] sm:text-5xl ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial'
                  }`}
                >
                  <span className="mr-2 text-xl font-medium text-[#946D1C] sm:text-3xl">
                    {bride.honorific}
                  </span>
                  {bride.name}
                </h2>
                <p
                  className={`mt-1 text-sm text-[#7B5A56] ${
                    lang === 'en' ? 'font-telugu' : 'font-editorial italic'
                  }`}
                >
                  {brideAlt.honorific} {brideAlt.name}
                </p>
                <p
                  className={`mt-1.5 text-xs text-[#644644] sm:text-sm ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  {lang === 'te'
                    ? `(${bride.parents} ${bride.relation})`
                    : `(${bride.relation} ${bride.parents})`}
                </p>
              </div>
            </motion.div>

            {/* Main Couple Portrait Frame */}
            {heroPhoto && (
              <motion.figure
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.3 }}
                className="mx-auto mt-8 max-w-xl"
              >
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#C59B38]/75 bg-[#2B0812] p-1.5 shadow-[0_18px_42px_-16px_rgba(75,10,24,0.38)]">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={heroPhoto.src}
                      alt={lang === 'te' ? heroPhoto.altTe : heroPhoto.altEn}
                      decoding="async"
                      className="h-64 w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] sm:h-80"
                    />
                  </div>
                </div>
                <figcaption
                  className={`mt-2.5 text-xs text-[#6B4A48] sm:text-sm ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial text-base italic'
                  }`}
                >
                  {t.gallery.heroPhotoCaption}
                </figcaption>
              </motion.figure>
            )}

            {/* Wedding Date & Muhurtham Summary Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-7 inline-flex flex-col items-center gap-1 rounded-2xl border border-[#C59B38]/65 bg-gradient-to-b from-[#FFFDF8] to-[#F4E7CC] px-6 py-3.5 shadow-sm sm:px-8"
            >
              <span
                className={`text-sm font-bold text-[#6B1224] sm:text-base ${
                  lang === 'te' ? 'font-telugu' : 'font-display tracking-wide'
                }`}
              >
                {t.hero.dateBadge}
              </span>
              <span
                className={`text-xs font-semibold text-[#8A1C33] sm:text-sm ${
                  lang === 'te' ? 'font-telugu' : ''
                }`}
              >
                {t.hero.timeBadge}
              </span>
            </motion.div>

            {/* Countdown */}
            <div className="mt-8">
              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-[#8C621B] ${
                  lang === 'te' ? 'font-telugu normal-case tracking-normal text-sm' : ''
                }`}
              >
                {t.hero.countdownLabel}
              </p>

              {countdown.status === 'upcoming' ? (
                <div
                  aria-live="polite"
                  className="mx-auto mt-3 grid max-w-lg grid-cols-4 gap-2 sm:gap-4"
                >
                  {countdownItems.map((item, idx) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      className="rounded-xl border border-[#C59B38]/55 bg-white/85 px-2 py-3 shadow-sm sm:px-4 sm:py-4"
                    >
                      <div className="font-display text-2xl font-bold tabular-nums text-[#6B1224] sm:text-3xl">
                        {item.value}
                      </div>
                      <div
                        className={`mt-1 text-[11px] font-medium text-[#6A4A48] sm:text-xs ${
                          lang === 'te' ? 'font-telugu' : 'uppercase tracking-wider'
                        }`}
                      >
                        {item.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p
                  className={`mx-auto mt-3 max-w-md rounded-xl border border-[#C59B38]/55 bg-[#F5ECDA]/90 px-4 py-3 text-sm font-semibold text-[#6B1224] ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  {countdown.status === 'imminent'
                    ? t.hero.countdownImminent
                    : t.hero.countdownPassed}
                </p>
              )}
            </div>

            {/* Primary Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#muhurtham"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B1224] px-6 py-3 text-sm font-semibold text-[#FBF7EE] shadow-md transition-all hover:bg-[#530C1B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224]"
              >
                <Calendar className="h-4 w-4 text-[#E5C678]" aria-hidden="true" />
                <span className={lang === 'te' ? 'font-telugu' : ''}>{t.hero.ctaCalendar}</span>
              </a>

              <a
                href="#venue"
                className="inline-flex items-center gap-2 rounded-full border border-[#6B1224]/35 bg-white/85 px-6 py-3 text-sm font-semibold text-[#6B1224] shadow-sm transition-all hover:border-[#6B1224] hover:bg-[#F5ECDA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224]"
              >
                <MapPin className="h-4 w-4 text-[#946D1C]" aria-hidden="true" />
                <span className={lang === 'te' ? 'font-telugu' : ''}>{t.hero.ctaDirections}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
