import { GlassmorphismNav } from "@/components/glassmorphism-nav"
import { HeroSection } from "@/components/hero-section"
import { RedesignedProblemSolutionSection } from "@/components/redesigned-problem-solution-section"
import { RedesignedFeaturesSection } from "@/components/redesigned-features-section"
import { AssessmentSection } from "@/components/assessment-section"
import { ATSFeaturesSection } from "@/components/ats-features-section"
import { InterviewPhaseSection } from "@/components/interview-phase-section"
import { AdvancedFeaturesSection } from "@/components/advanced-features-section"
import { AITeamSection } from "@/components/ai-team-section"
import { ShadcnTestimonialsSection } from "@/components/shadcn-testimonials-section"
import { NewCardSection } from "@/components/new-card-section"
import { CTASection } from "@/components/cta-section"
import { RedesignedFooter } from "@/components/redesigned-footer"

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <main className="min-h-screen relative overflow-hidden">
        <div className="relative z-10">
          <GlassmorphismNav />
          <HeroSection />
          <RedesignedProblemSolutionSection />
          <RedesignedFeaturesSection />
          <AssessmentSection />
          <ATSFeaturesSection />
          <InterviewPhaseSection />
          <AdvancedFeaturesSection />
          <AITeamSection />
          <ShadcnTestimonialsSection />
          <NewCardSection />
          <CTASection />
          <RedesignedFooter />
        </div>
      </main>
    </div>
  )
}
