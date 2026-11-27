import { Navbar } from "./components/Navbar"
import { HeroSection } from "./components/HeroSection"
import { TrustBar } from "./components/TrustBar"
import { ServicesSection } from "./components/ServicesSection"
import { AppointmentSection } from "./components/AppointmentSection"
import { SchedulesAndLocation } from "./components/SchedulesAndLocation"
import { EmergencyGuideSection } from "./components/EmergencyGuideSection"
import { CommunitySection } from "./components/CommunitySection"
import { TestimonialsSection } from "./components/Testimonials"
import { FAQSection } from "./components/FAQSection"
import { Footer } from "./components/Footer"

function App() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <TrustBar />

      <ServicesSection />

      <AppointmentSection />

      <SchedulesAndLocation />

      <EmergencyGuideSection />

      <CommunitySection />

      <TestimonialsSection />

      <FAQSection />

      <Footer />
    </>
  )
}

export default App