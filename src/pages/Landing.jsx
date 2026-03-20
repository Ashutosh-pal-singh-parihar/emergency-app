import { getLenis } from '../lib/scroll'
import Navbar from '../components/landing/Navbar'
import HeroSection from '../components/landing/HeroSection'
import MarqueeTicker from '../components/landing/MarqueeTicker'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import RolesSection from '../components/landing/RolesSection'
import FeaturesSection from '../components/landing/FeaturesSection'
import StatsSection from '../components/landing/StatsSection'
import CTABanner from '../components/landing/CTABanner'
import Footer from '../components/landing/Footer'

export default function Landing() {
  const handleNavScroll = (sectionId) => {
    getLenis()?.scrollTo(`#${sectionId}`, { duration: 1.4, offset: -80 })
  }

  return (
    <div style={{ background: 'var(--bg)' }}>
      <Navbar onNavClick={handleNavScroll} />
      <HeroSection />
      <MarqueeTicker />
      <section id="how-it-works"><HowItWorksSection /></section>
      <section id="roles"><RolesSection /></section>
      <section id="features"><FeaturesSection /></section>
      <section id="stats"><StatsSection /></section>
      <CTABanner />
      <Footer />
    </div>
  )
}
