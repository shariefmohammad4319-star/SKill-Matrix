import { Button } from "@/components/ui/button"
import RotatingText from "./RotatingText"
import { BlackRotatingText } from "./black-rotating-text"

const ArrowRight = () => (
  <svg
    className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

const Play = ({ className = "" }) => (
  <svg
    className={`mr-2 h-5 w-5 group-hover:scale-110 transition-transform ${className}`}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      d="M8 5v14l11-7z"
    />
  </svg>
)

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative bg-[var(--background)]">
      <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in-hero">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--primary)] backdrop-blur-md border border-[var(--primary)] text-[var(--primary-foreground)] text-sm font-medium mb-8 mt-12 animate-fade-in-badge">
          <span className="w-2 h-2 bg-[var(--primary-foreground)] rounded-full mr-2 animate-pulse"></span>
          AI-Powered Skills Intelligence Platform
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 animate-fade-in-heading leading-tight">
          <span className="text-[var(--text)]">Empowering the</span>
          <br />
          <span className="text-[var(--text)]">Future of Work With</span>
        </h1>
        
        {/* Black Rotating Text Container - Positioned to match subtitle size */}
        <div className="flex justify-center mb-8">
          <BlackRotatingText />
        </div>

        {/* Subheading */}
        <p className="text-base sm:text-xl md:text-2xl text-[var(--text)] text-balance max-w-sm sm:max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-4 sm:px-0 animate-fade-in-subheading font-light">
          Everything you need to hire the best talent — all in one simple platform powered by AI.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-16 animate-fade-in-buttons">
          <Button
            size="lg"
            className="bg-[var(--accent)] text-[var(--accent-foreground)] rounded-full px-8 py-4 text-lg font-medium transition-all duration-300 hover:bg-[var(--accent)]/90 hover:scale-105 hover:shadow-lg group cursor-pointer relative overflow-hidden"
          >
            Request Demo
            <ArrowRight />
          </Button>

          <Button
            size="lg"
            className="relative bg-[var(--background)] text-[var(--accent)] border border-[var(--accent)] rounded-full px-8 py-4 text-lg font-medium transition-all duration-300 hover:bg-[var(--background)] hover:scale-105 group cursor-pointer overflow-hidden"
          >
            <span className="flex items-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-0">
              <Play />
              <span>Watch Demo</span>
            </span>
            <span className="absolute inset-0 flex items-center justify-center opacity-0 scale-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
              <Play className="w-10 h-10 text-[var(--accent)]" />
            </span>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="text-center px-4 hidden sm:block overflow-hidden animate-fade-in-trust">
          <p className="text-sm text-[var(--text)]/70 mb-6">Trusted by leading organizations</p>
          <div className="relative overflow-hidden w-full max-w-4xl mx-auto">
            <div className="flex items-center gap-8 opacity-60 hover:opacity-80 transition-all duration-500 animate-slide-left">
              <div className="flex items-center gap-8 whitespace-nowrap">
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">TechGlobal</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">InnovateCorp</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">FutureTech</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">SkillDriven</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">TalentFirst</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">GrowthCo</div>
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex items-center gap-8 whitespace-nowrap">
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">TechGlobal</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">InnovateCorp</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">FutureTech</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">SkillDriven</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">TalentFirst</div>
                <div className="text-base sm:text-lg font-semibold text-[var(--text)]">GrowthCo</div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Trust Indicators */}
        <div className="text-center px-4 mb-8 sm:hidden overflow-hidden animate-fade-in-trust">
          <p className="text-sm text-[var(--text)]/70 mb-6">Trusted by leading organizations</p>
          <div className="relative overflow-hidden w-full max-w-sm mx-auto">
            {/* Left blur fade */}
            <div className="absolute left-0 top-0 w-8 h-full bg-gradient-to-r from-[var(--background)] to-transparent z-10 pointer-events-none"></div>
            {/* Right blur fade */}
            <div className="absolute right-0 top-0 w-8 h-full bg-gradient-to-l from-[var(--background)] to-transparent z-10 pointer-events-none"></div>
            <div className="flex items-center gap-6 opacity-60 animate-slide-left-mobile">
              <div className="flex items-center gap-6 whitespace-nowrap">
                <div className="text-sm font-semibold text-[var(--text)]">TechGlobal</div>
                <div className="text-sm font-semibold text-[var(--text)]">InnovateCorp</div>
                <div className="text-sm font-semibold text-[var(--text)]">FutureTech</div>
                <div className="text-sm font-semibold text-[var(--text)]">SkillDriven</div>
                <div className="text-sm font-semibold text-[var(--text)]">TalentFirst</div>
                <div className="text-sm font-semibold text-[var(--text)]">GrowthCo</div>
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex items-center gap-6 whitespace-nowrap">
                <div className="text-sm font-semibold text-[var(--text)]">TechGlobal</div>
                <div className="text-sm font-semibold text-[var(--text)]">InnovateCorp</div>
                <div className="text-sm font-semibold text-[var(--text)]">FutureTech</div>
                <div className="text-sm font-semibold text-[var(--text)]">SkillDriven</div>
                <div className="text-sm font-semibold text-[var(--text)]">TalentFirst</div>
                <div className="text-sm font-semibold text-[var(--text)]">GrowthCo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}