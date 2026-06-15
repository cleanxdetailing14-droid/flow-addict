import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyPhoneButton from '@/components/ui/StickyPhoneButton'
import HeroSection from '@/components/sections/HeroSection'
import TrustBar from '@/components/sections/TrustBar'
import WhyChooseSection from '@/components/sections/WhyChooseSection'
import ServicesSection from '@/components/sections/ServicesSection'
import BeforeAfterSection from '@/components/sections/BeforeAfterSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQSection from '@/components/sections/FAQSection'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] btn-primary"
      >
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <WhyChooseSection />
        <ServicesSection />
        <BeforeAfterSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
      <StickyPhoneButton />
    </>
  )
}
