import { useState } from 'react'
import { CoupleSection } from './components/CoupleSection.jsx'
import { FamilySection } from './components/FamilySection.jsx'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { HeroSection } from './components/HeroSection.jsx'
import { OpeningInvitation } from './components/OpeningInvitation.jsx'
import { VenueSection } from './components/VenueSection.jsx'
import { WeddingDetailsSection } from './components/WeddingDetailsSection.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'

function WeddingInvitationApp() {
  const [openingVisible, setOpeningVisible] = useState(true)

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setOpeningVisible(true)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {openingVisible && (
        <OpeningInvitation onClose={() => setOpeningVisible(false)} />
      )}

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <CoupleSection />
        <WeddingDetailsSection />
        <VenueSection />
        <FamilySection />
      </main>

      <Footer onReplayOpening={handleReplayOpening} />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <WeddingInvitationApp />
    </LanguageProvider>
  )
}
