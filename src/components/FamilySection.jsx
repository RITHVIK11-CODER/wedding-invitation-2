import { motion } from 'motion/react'
import { Home, Users } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { CornerFiligree, FloralDivider } from './ornaments/SacredOrnaments.jsx'

export function FamilySection() {
  const { lang, t } = useLanguage()
  const family = WEDDING_DATA.family[lang]

  return (
    <section id="family" className="scroll-mt-6 px-4 py-12 sm:px-6 sm:py-16">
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
            {t.family.eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold text-[#6B1224] sm:text-4xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.family.title}
          </h2>
          <FloralDivider className="mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="patrika-card relative mt-10 rounded-2xl p-2.5 sm:p-4"
        >
          <div className="patrika-inner-frame relative rounded-xl px-6 py-9 text-center sm:px-10 sm:py-12">
            <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 opacity-80" />
            <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 opacity-80" />
            <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 opacity-80" />
            <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 opacity-80" />

            {/* Original Sacred Telugu Sloka & Blessings from Page 2 */}
            <div className="mx-auto max-w-2xl rounded-xl border border-[#C59B38]/45 bg-[#F5ECDA]/65 px-5 py-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C621B]">
                {t.family.slokaCaption}
              </p>
              <p className="mt-3 font-telugu text-sm font-semibold text-[#5A1E25] sm:text-base">
                {WEDDING_DATA.family.te.ancestors}
              </p>
              <div className="mt-3 space-y-1 font-telugu text-sm leading-relaxed text-[#4B0A18] sm:text-base">
                {WEDDING_DATA.sacredTexts.slokaTe.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            {/* Original Telugu Invitation Verse from Page 2 */}
            <div className="mx-auto mt-6 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C621B]">
                {t.family.teluguVerseLabel}
              </p>
              <blockquote className="mt-2 font-telugu text-base font-medium leading-loose text-[#6B1224] sm:text-lg">
                “{WEDDING_DATA.sacredTexts.invitationVerseTe}”
              </blockquote>
            </div>

            <FloralDivider className="my-7" />

            {/* Inviting Family */}
            <div className="mx-auto max-w-xl space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B38]/60 bg-[#6B1224] text-[#F1D78A]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>

              <p
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-[#8C621B] ${
                  lang === 'te' ? 'font-telugu normal-case tracking-normal text-sm' : ''
                }`}
              >
                {t.family.invitedByLabel}
              </p>

              <h3
                className={`text-2xl font-bold text-[#6B1224] sm:text-3xl ${
                  lang === 'te' ? 'font-telugu' : 'font-editorial'
                }`}
              >
                {family.invitedBy}
              </h3>

              <p
                className={`inline-flex items-center justify-center gap-2 text-sm text-[#583938] sm:text-base ${
                  lang === 'te' ? 'font-telugu' : ''
                }`}
              >
                <Home className="h-4 w-4 shrink-0 text-[#946D1C]" aria-hidden="true" />
                <span>{family.address}</span>
              </p>

              <p
                className={`pt-2 text-sm text-[#6B1224] ${
                  lang === 'te' ? 'font-telugu font-medium' : 'font-editorial text-lg italic'
                }`}
              >
                {family.compliments}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
