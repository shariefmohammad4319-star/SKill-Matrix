"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const AlertTriangle = () => (
  <svg className="h-6 w-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-2.186-.833-2.956 0L3.858 16.5c-.77.833.192 2.5 1.732 2.5z"
    />
  </svg>
)

const CheckCircle = () => (
  <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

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

export function ProblemSolutionSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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
    <section ref={sectionRef} className="py-16 sm:py-24 px-4 relative z-10 bg-[var(--background-50)]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-12 sm:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--accent-500)] backdrop-blur-md border border-[var(--accent-500)] text-white text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            The Recruitment Challenge
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-900)] text-balance mb-4 sm:mb-6">
            From long hiring cycles to fast hiring decisions
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[var(--text-700)] max-w-3xl mx-auto font-light leading-relaxed">
            Without intelligent candidate screening and assessment, you're missing top talent. Here's how ATS SkillMatrix transforms recruitment.
          </p>
        </div>

        {/* Main Problem/Solution Cards */}
        <div
          className={`grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-20 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Problem Card */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 h-full hover:bg-white/10 transition-all duration-500 hover:border-red-400/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <AlertTriangle />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--accent-500)]">The Challenge</h3>
              </div>


              {/* Problem Points */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--accent-500)] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--text-700)] text-sm sm:text-base">
                    Resume screening takes too long
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--accent-500)] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--text-700)] text-sm sm:text-base">
                    Hard to compare real skills across candidates
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--accent-500)] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--text-700)] text-sm sm:text-base">Scheduling interviews is slow and manual</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[var(--accent-500)] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[var(--text-700)] text-sm sm:text-base">Offer and document steps are confusing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Solution Card */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 h-full hover:bg-white/10 transition-all duration-500 hover:border-green-400/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-green-500/20">
                  <CheckCircle />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--primary-500)]">ATS SkillMatrix Solution</h3>
              </div>


              {/* Solution Points */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle />
                  <p className="text-[var(--text-700)] text-sm sm:text-base">AI automatically matches candidates with the right jobs</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle />
                  <p className="text-[var(--text-700)] text-sm sm:text-base">Test candidates with MCQ, voice, video and text tasks</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle />
                  <p className="text-[var(--text-700)] text-sm sm:text-base">Auto-schedule interviews with Google or Teams integration</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle />
                  <p className="text-[var(--text-700)] text-sm sm:text-base">Create and send offer letters with editable templates</p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* CTA Section */}
        <div
          className={`text-center bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 transition-all duration-1000 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text-900)] mb-3 sm:mb-4 text-balance">
            Transform Your Recruitment Process Today
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-[var(--text-700)] mb-6 sm:mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            Get a free recruitment assessment and discover how ATS SkillMatrix can streamline your hiring with AI-powered matching, assessment, and automation for HR Managers, Recruiters, and Talent Acquisition Leaders.
          </p>
          <Button
            size="lg"
            className="bg-[var(--primary-500)] text-white rounded-full px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium transition-all duration-300 hover:bg-[var(--primary-600)] hover:scale-105 hover:shadow-lg group cursor-pointer"
          >
            Get Free Skills Assessment
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  )
}
