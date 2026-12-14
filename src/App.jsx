import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CoupleGallerySection } from './components/CoupleGallerySection.jsx'
import { CoupleSection } from './components/CoupleSection.jsx'
import { FamilySection } from './components/FamilySection.jsx'
import { FloatingLanguageToggle } from './components/FloatingLanguageToggle.jsx'
import { Footer } from './components/Footer.jsx'
import { HeroSection } from './components/HeroSection.jsx'
import { OpeningInvitation } from './components/OpeningInvitation.jsx'
import { Petals } from './components/Petals.jsx'
import { VenueSection } from './components/VenueSection.jsx'
import { WeddingDetailsSection } from './components/WeddingDetailsSection.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { useLanguage } from './hooks/useLanguage.js'

gsap.registerPlugin(ScrollTrigger)

function WeddingInvitationApp() {
  const { t } = useLanguage()
  const [openingVisible, setOpeningVisible] = useState(true)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (openingVisible) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    let rafId = 0
    const onRaf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(onRaf)
    }
    rafId = requestAnimationFrame(onRaf)

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return
      const target = document.querySelector(hash)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -16 })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [openingVisible])

  const handleReplayOpening = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setOpeningVisible(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#6B1224] focus:px-3 focus:py-2 focus:text-sm focus:text-[#FBF7EE]"
        >
          {t.accessibility.skipToContent}
        </a>

        <AnimatePresence mode="wait">
          {openingVisible && (
            <OpeningInvitation onClose={() => setOpeningVisible(false)} />
          )}
        </AnimatePresence>

        {!openingVisible && (
          <>
            <Petals />
            <FloatingLanguageToggle />
          </>
        )}

        <main id="main-content" className="relative z-10 flex-1 overflow-x-clip">
          <HeroSection />
          <CoupleSection />
          <CoupleGallerySection />
          <WeddingDetailsSection />
          <VenueSection />
          <FamilySection />
        </main>

        <Footer onReplayOpening={handleReplayOpening} />
      </div>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <WeddingInvitationApp />
    </LanguageProvider>
  )
}
