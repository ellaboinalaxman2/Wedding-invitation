import React, { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import HeroSection from './components/HeroSection'
import CoupleGallery from './components/CoupleGallery'
import CountdownSection from './components/CountdownSection'
import CeremonyDetails from './components/CeremonyDetails'
import VenueSection from './components/VenueSection'
import FamilySection from './components/FamilySection'
import FooterSection from './components/FooterSection'
import FloatingPetals from './components/FloatingPetals'
import MusicPlayer from './components/MusicPlayer'
import QuickNav from './components/QuickNav'

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false)

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF6EE] text-[#3D0614] relative">
        <AnimatePresence mode="wait">
          {!isInvitationOpen && (
            <WelcomeScreen key="welcome" onOpen={handleOpenInvitation} />
          )}
        </AnimatePresence>

        {isInvitationOpen && (
          <>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#FFF1B8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#3D0614]"
            >
              Skip to wedding invitation
            </a>
            <FloatingPetals count={8} variant="subtle" />
            <QuickNav />
            <main id="main-content" className="relative z-0 overflow-x-hidden">
              <HeroSection />
              <CoupleGallery />
              <CountdownSection />
              <CeremonyDetails />
              <VenueSection />
              <FamilySection />
            </main>
            <FooterSection />
            <MusicPlayer />
          </>
        )}
      </div>
    </MotionConfig>
  )
}
