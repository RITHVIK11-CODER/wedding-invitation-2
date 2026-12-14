import { motion } from 'motion/react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { CornerFiligree, FloralDivider } from './ornaments/SacredOrnaments.jsx'

function MonogramMedallion({ letter, subtitle }) {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C59B38]/75 bg-gradient-to-br from-[#6B1224] via-[#7A162B] to-[#4B0A18] shadow-md">
      <div className="pointer-events-none absolute inset-1.5 rounded-full border border-[#E5C678]/50 border-dashed" />
      <div className="text-center">
        <span className="block font-editorial text-4xl font-bold leading-none text-[#F2D98D]">
          {letter}
        </span>
        <span className="mt-1 block font-telugu text-[11px] font-medium text-[#F5ECDA]/90">
          {subtitle}
        </span>
      </div>
    </div>
  )
}

export function CoupleSection() {
  const { lang, t } = useLanguage()
  const groom = WEDDING_DATA.couple.groom[lang]
  const bride = WEDDING_DATA.couple.bride[lang]

  const cards = [
    {
      id: 'groom',
      role: t.couple.groomRole,
      monogram: lang === 'te' ? 'అ' : 'A',
      monogramSub: lang === 'te' ? 'Ajay' : 'అజయ్',
      honorific: groom.honorific,
      name: groom.name,
      lineageLabel: t.couple.groomLineageLabel,
      details: t.couple.groomDetails,
      parents: groom.parents,
    },
    {
      id: 'bride',
      role: t.couple.brideRole,
      monogram: lang === 'te' ? 'ని' : 'N',
      monogramSub: lang === 'te' ? 'Nikhila' : 'నిఖిల',
      honorific: bride.honorific,
      name: bride.name,
      lineageLabel: t.couple.brideLineageLabel,
      details: t.couple.brideDetails,
      parents: bride.parents,
    },
  ]

  return (
    <section id="couple" className="scroll-mt-6 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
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
            {t.couple.eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold text-[#6B1224] sm:text-4xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.couple.title}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-xl text-sm text-[#644644] sm:text-base ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            {t.couple.subtitle}
          </p>
          <FloralDivider className="mt-4" />
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {cards.map((person, index) => (
            <motion.article
              key={person.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              className="patrika-card relative rounded-2xl p-2.5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="patrika-inner-frame relative h-full rounded-xl px-6 py-8 text-center sm:px-8">
                <CornerFiligree position="top-left" className="absolute left-1 top-1 opacity-75" />
                <CornerFiligree position="top-right" className="absolute right-1 top-1 opacity-75" />

                <span
                  className={`inline-block rounded-full border border-[#C59B38]/60 bg-[#F5ECDA] px-4 py-1 text-xs font-semibold text-[#6B1224] ${
                    lang === 'te' ? 'font-telugu' : 'uppercase tracking-[0.18em]'
                  }`}
                >
                  {person.role}
                </span>

                <div className="mt-5">
                  <MonogramMedallion letter={person.monogram} subtitle={person.monogramSub} />
                </div>

                <h3
                  className={`mt-5 text-2xl font-bold text-[#6B1224] sm:text-3xl ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial'
                  }`}
                >
                  <span className="mr-1.5 text-lg font-medium text-[#946D1C] sm:text-2xl">
                    {person.honorific}
                  </span>
                  {person.name}
                </h3>

                <div className="mx-auto my-4 h-px w-20 bg-[#C59B38]/55" />

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8C621B]">
                  {person.lineageLabel}
                </p>
                <p
                  className={`mt-1.5 text-base font-semibold text-[#4B0A18] ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  {person.parents}
                </p>
                <p
                  className={`mt-1 text-sm text-[#644644] ${
                    lang === 'te' ? 'font-telugu' : ''
                  }`}
                >
                  {person.details}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
