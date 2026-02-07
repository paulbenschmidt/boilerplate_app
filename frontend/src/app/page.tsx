import {
  Header,
  HeroSection,
  Features,
  HowItWorks,
  Footer,
} from "@/components/landing"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <Features />
        <HowItWorks />
        {/* <SocialProof /> */}
        {/* <Testimonials /> */}
        {/* <FinalCTA /> */}
      </main>
      <Footer />
    </div>
  )
}
