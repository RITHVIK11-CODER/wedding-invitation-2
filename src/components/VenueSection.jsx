import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { copyToClipboard } from '../utils/share.js'
import { CornerFiligree, FloralDivider } from './ornaments/SacredOrnaments.jsx'

export function VenueSection() {
  const { lang, t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const venue = WEDDING_DATA.venue[lang]
  const venueAlt = WEDDING_DATA.venue[lang === 'en' ? 'te' : 'en']

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(venue.fullAddress)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    }
  }

  return (
    <section id="venue" className="scroll-mt-6 px-4 py-12 sm:px-6 sm:py-16">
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
            {t.venue.eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold text-[#6B1224] sm:text-4xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.venue.title}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-xl text-sm text-[#644644] sm:text-base ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            {t.venue.subtitle}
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
            <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 opacity-75" />
            <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 opacity-75" />

            <div className="grid items-center gap-8 md:grid-cols-5">
              {/* Address Details */}
              <div className="text-center md:col-span-3 md:text-left">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B38]/60 bg-[#6B1224] text-[#F1D78A] shadow-sm md:mx-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3
                  className={`mt-4 text-2xl font-bold text-[#6B1224] sm:text-3xl ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial'
                  }`}
                >
                  {venue.name}
                </h3>

                <p
                  className={`mt-1 text-sm text-[#7B5A56] ${
                    lang === 'en' ? 'font-telugu' : 'font-editorial italic'
                  }`}
                >
                  {venueAlt.name}
                </p>

                <div className="mt-5 space-y-2 rounded-xl border border-[#C59B38]/40 bg-white/75 p-4 text-sm text-[#4B0A18]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8C621B]">
                    {t.venue.addressLabel}
                  </p>
                  <p className={`text-base font-semibold leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {venue.street}
                    <br />
                    {venue.locality}
                  </p>
                  <p className={`pt-1 text-xs text-[#644644] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    <span className="font-semibold text-[#6B1224]">{t.venue.landmarkLabel}:</span>{' '}
                    {t.venue.landmarkValue}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <a
                    href={WEDDING_DATA.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#6B1224] px-6 py-3 text-sm font-semibold text-[#FBF7EE] shadow-md transition-all hover:bg-[#530C1B] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1224]"
                  >
                    <Navigation className="h-4 w-4 text-[#E5C678]" aria-hidden="true" />
                    <span className={lang === 'te' ? 'font-telugu' : ''}>
                      {t.venue.directionsBtn}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#6B1224]/35 bg-white/90 px-5 py-3 text-sm font-semibold text-[#6B1224] shadow-sm transition-all hover:border-[#6B1224] hover:bg-[#F5ECDA]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#2D5A3D]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#946D1C]" aria-hidden="true" />
                    )}
                    <span className={lang === 'te' ? 'font-telugu' : ''}>
                      {copied ? t.venue.copiedAddressBtn : t.venue.copyAddressBtn}
                    </span>
                  </button>
                </div>
              </div>

              {/* Verified Map Link Summary Panel */}
              <div className="md:col-span-2">
                <div className="rounded-2xl border border-[#C59B38]/60 bg-gradient-to-b from-[#6B1224] to-[#4B0A18] p-6 text-center text-[#FBF7EE] shadow-md">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E5C678]/60 bg-[#FBF7EE]/10">
                    <Navigation className="h-7 w-7 text-[#F1D78A]" aria-hidden="true" />
                  </div>

                  <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#F1D78A]">
                    Location Map
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed text-[#F5ECDA]/90 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t.venue.qrNote}
                  </p>

                  <a
                    href={WEDDING_DATA.venue.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex max-w-full items-center gap-1.5 break-all rounded-lg border border-[#E5C678]/45 bg-black/20 px-3 py-2 text-xs font-medium text-[#F1D78A] underline decoration-[#E5C678]/50 underline-offset-4 transition-colors hover:bg-black/35"
                  >
                    <span>share.google/MAJzg5LP3NIwO4v3a</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
