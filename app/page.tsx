import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SegurosSection } from "@/components/seguros-section"
import { ServiciosSection } from "@/components/servicios-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FacebookButton } from "@/components/facebook-button"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SegurosSection />
        <ServiciosSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <FacebookButton />
    </>
  )
}
