import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { WEDDING_DATA } from '../data/weddingData.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { CornerFiligree, FloralDivider } from './ornaments/SacredOrnaments.jsx'

export function CoupleGallerySection() {
  const { lang, t } = useLanguage()
  const [selectedIndex, setSelectedIndex] = useState(null)
  const closeButtonRef = useRef(null)
  const touchStartX = useRef(null)

  const photos = WEDDING_DATA.photos

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length))
  }, [photos.length])

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
  }, [photos.length])

  useEffect(() => {
    if (selectedIndex === null) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowRight') {
        showNext()
      } else if (event.key === 'ArrowLeft') {
        showPrev()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex, showNext, showPrev])

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) < 40) return
    if (deltaX > 0) {
      showPrev()
    } else {
      showNext()
    }
  }

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  return (
    <section id="gallery" className="scroll-mt-6 px-4 py-12 sm:px-6 sm:py-16">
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
            {t.gallery.eyebrow}
          </p>
          <h2
            className={`mt-2 text-3xl font-bold text-[#6B1224] sm:text-4xl ${
              lang === 'te' ? 'font-telugu' : 'font-editorial'
            }`}
          >
            {t.gallery.title}
          </h2>
          <p
            className={`mx-auto mt-2 max-w-xl text-sm text-[#644644] sm:text-base ${
              lang === 'te' ? 'font-telugu' : ''
            }`}
          >
            {t.gallery.subtitle}
          </p>
          <FloralDivider className="mt-4" />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {photos.map((photo, index) => {
            const alt = lang === 'te' ? photo.altTe : photo.altEn
            const caption = lang === 'te' ? photo.captionTe : photo.captionEn

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: index * 0.12 }}
                className="patrika-card group relative overflow-hidden rounded-2xl p-2.5 sm:p-3"
              >
                <div className="patrika-inner-frame relative overflow-hidden rounded-xl p-1.5">
                  <CornerFiligree position="top-left" className="absolute left-1 top-1 z-10 opacity-75" />
                  <CornerFiligree position="top-right" className="absolute right-1 top-1 z-10 opacity-75" />

                  <div className="relative overflow-hidden rounded-lg bg-[#2B0812]">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`${t.gallery.viewPhoto}: ${alt}`}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B38]"
                    >
                      <img
                        src={photo.src}
                        alt={alt}
                        loading="lazy"
                        decoding="async"
                        className="h-[340px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] sm:h-[420px]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`${t.gallery.viewPhoto}: ${alt}`}
                      className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5C678]/65 bg-[#4B0A18]/80 text-[#FBF7EE] shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#6B1224]"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <figcaption
                    className={`px-3 pb-2 pt-3.5 text-center text-[#5C2734] ${
                      lang === 'te' ? 'font-telugu text-base font-medium' : 'font-editorial text-lg italic sm:text-xl'
                    }`}
                  >
                    {caption}
                  </figcaption>
                </div>
              </motion.figure>
            )
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelectedIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#20050C]/92 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              <div className="mb-3 flex items-center justify-between text-xs text-[#F1D78A]">
                <span className="rounded-full border border-[#C59B38]/45 bg-[#4B0A18]/85 px-3 py-1 font-medium tabular-nums">
                  {selectedIndex + 1} / {photos.length}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t.gallery.closeLightbox}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5C678]/50 bg-[#4B0A18] text-[#FBF7EE] transition-colors hover:bg-[#6B1224] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D78A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#C59B38]/55 bg-[#260710] shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedPhoto.id}
                    src={selectedPhoto.src}
                    alt={lang === 'te' ? selectedPhoto.altTe : selectedPhoto.altEn}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.985 }}
                    transition={{ duration: 0.25 }}
                    className="mx-auto max-h-[70vh] w-full object-contain"
                  />
                </AnimatePresence>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 text-[#FBF7EE]">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={t.gallery.prevPhoto}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E5C678]/45 bg-[#4B0A18]/90 px-4 py-2 text-sm font-medium transition-colors hover:bg-[#6B1224] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D78A]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span className={lang === 'te' ? 'font-telugu' : ''}>{t.gallery.prevPhoto}</span>
                </button>

                <p
                  className={`hidden text-center text-sm text-[#F1D78A] sm:block ${
                    lang === 'te' ? 'font-telugu' : 'font-editorial text-base italic'
                  }`}
                >
                  {lang === 'te' ? selectedPhoto.captionTe : selectedPhoto.captionEn}
                </p>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label={t.gallery.nextPhoto}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E5C678]/45 bg-[#4B0A18]/90 px-4 py-2 text-sm font-medium transition-colors hover:bg-[#6B1224] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D78A]"
                >
                  <span className={lang === 'te' ? 'font-telugu' : ''}>{t.gallery.nextPhoto}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
