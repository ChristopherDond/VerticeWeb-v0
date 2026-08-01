import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Marquee } from "@/components/marquee"
import { ProblemSection } from "@/components/problem-section"
import { ManifestoSection } from "@/components/manifesto-section"
import { HowItWorks } from "@/components/how-it-works"
import { PillarsSection } from "@/components/pillars-section"
import { VioletaSection } from "@/components/violeta-section"
import { AudienceSection } from "@/components/audience-section"
import { BusinessModel } from "@/components/business-model"
import { OdsSection } from "@/components/ods-section"
import { VisionCta } from "@/components/vision-cta"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Header />
      <HeroSection />
      <Marquee />
      <ProblemSection />
      <ManifestoSection />
      <HowItWorks />
      <PillarsSection />
      <VioletaSection />
      <AudienceSection />
      <BusinessModel />
      <OdsSection />
      <VisionCta />
      <Footer />
    </main>
  )
}
