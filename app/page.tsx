import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { BentoGrid } from "@/components/bento-grid"
import { EventsTimeline } from "@/components/events-timeline"
import { Stats } from "@/components/stats"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { MulearnBgSymbol } from "@/components/mulearn-bg-symbol"
import { ParticleField } from "@/components/particles"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ backgroundColor: "#030303" }}>
      {/* Animated mulearn symbol background */}
      <MulearnBgSymbol />

      {/* Interactive particle field */}
      <ParticleField />

      {/* Global mesh gradient blobs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute -left-[20%] top-0 h-[800px] w-[800px] rounded-full opacity-15 blur-[180px]"
          style={{ background: "radial-gradient(circle, #8a2be2, transparent 60%)" }}
        />
        <div
          className="absolute -right-[15%] bottom-0 h-[700px] w-[700px] rounded-full opacity-10 blur-[160px]"
          style={{ background: "radial-gradient(circle, #00bfff, transparent 60%)" }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <BentoGrid />
        <EventsTimeline />
        <Stats />
        <CTASection />
        <Footer />
      </div>
    </main>
  )
}
