"use client"

import { useState, useEffect, useRef } from "react"
import { MessageCircle, Clock, Zap } from "lucide-react"
import { AnimatedBeamStandalone } from "@/components/animated-beam-standalone"

export function AITeamSection() {
  const sectionRef = useRef<HTMLElement>(null) // Added section ref for intersection observer
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          console.log("[v0] AI Team Section is now visible")
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="ai-team" ref={sectionRef} className="relative z-10">
      <div className="bg-[var(--background-100)] rounded-b-[3rem] pt-16 sm:pt-24 pb-12 sm:pb-16 px-4 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div
              className={`inline-flex items-center gap-2 bg-[var(--primary-500)]/10 border border-[var(--primary-500)]/20 text-[var(--primary-500)] px-4 py-2 rounded-full text-sm font-medium mb-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              ATS Intelligence in Action
            </div>

            <h2
              className={`text-4xl md:text-5xl font-bold text-[var(--text-900)] mb-4 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              See How ATS SkillMatrix{" "}
              <span className="bg-gradient-to-r from-[var(--primary-500)] to-[var(--primary-300)] bg-clip-text text-transparent">
                Streamlines Recruitment
              </span>
            </h2>

            <p
              className={`text-xl text-[var(--text-700)] max-w-2xl mx-auto transition-all duration-1000 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Watch how SkillMatrix automates candidate matching, assessment, and hiring workflows with AI intelligence.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 max-w-7xl mx-auto">
            {/* Left side - Text content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center lg:h-[600px] space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div
                className={`transition-all duration-1000 delay-600 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
              >
                <h3 className="text-2xl lg:text-3xl font-bold text-[var(--text-900)] mb-4 lg:mb-6">
                  AI-Powered Recruitment Automation
                </h3>

                <div className="space-y-3 lg:space-y-4 text-base lg:text-lg text-[var(--text-700)] leading-relaxed">
                  <p>
                    While you focus on strategic hiring decisions, ATS SkillMatrix automates candidate matching, assessment, and interview scheduling 24/7.
                  </p>

                  <p>
                    Our AI intelligence streamlines your entire recruitment workflow, from initial screening to offer letter generation, saving you hours each week.
                  </p>

                  <p className="text-lg lg:text-xl font-semibold text-[var(--text-900)]">
                    Organizations using SkillMatrix see 70% faster hiring cycles and 50% reduction in time-to-hire.
                  </p>
                </div>
              </div>

              <div
                className={`transition-all duration-1000 delay-800 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
              >
                <div className="p-4 lg:p-6 bg-slate-50 rounded-xl border-l-4 border-slate-900">
                  <p className="text-slate-800 font-medium text-sm lg:text-base">
                    "We went from missing 70% of after-hours car inquiries to capturing every single lead. Our test
                    drive bookings increased 50% in the first month."
                  </p>
                  <p className="text-xs lg:text-sm text-slate-600 mt-2">— Mike Rodriguez, Car Dealership Owner</p>
                </div>
              </div>
            </div>

            {/* Right side - Animated Beam */}
            <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">
              <div className="w-full">
                <div
                  className={`relative transition-all duration-1000 delay-600 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                >
                  <AnimatedBeamStandalone />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}