"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef, useState } from "react"

const AlertTriangle = () => (
  <svg className="h-5 w-5 text-[var(--accent-500)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-2.186-.833-2.956 0L3.858 16.5c-.77.833.192 2.5 1.732 2.5z"
    />
  </svg>
)

const CheckCircle = () => (
  <svg className="h-5 w-5 text-[var(--primary-500)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export function RedesignedProblemSolutionSection() {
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

  const problems = [
    "Resume screening takes too long",
    "Hard to compare real skills across candidates",
    "Scheduling interviews is slow and manual",
    "Offer and document steps are confusing"
  ]

  const solutions = [
    "AI automatically matches candidates with the right jobs",
    "Test candidates with MCQ, voice, video and text tasks",
    "Auto-schedule interviews with Google or Teams integration",
    "Create and send offer letters with editable templates"
  ]

  return (
    <section ref={sectionRef} className="py-16 px-4 sm:px-6 bg-[var(--background-50)]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--accent-500)] backdrop-blur-md border border-[var(--accent-500)] text-white text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            The Recruitment Challenge
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-900)] text-balance mb-4">
            From long hiring cycles to fast hiring decisions
          </h2>
          <p className="text-base md:text-lg text-[var(--text-700)] max-w-2xl mx-auto">
            Without intelligent candidate screening and assessment, you're missing top talent. Here's how ATS SkillMatrix transforms recruitment.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div
          className={`grid lg:grid-cols-2 gap-8 mb-12 transition-all duration-300 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Problem Column with Orange Background */}
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-50)]/70 to-[var(--accent-300)]/10"></div>
            <div className="relative p-6 sm:p-8 h-full">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--accent-500)] mb-6">The Challenge</h3>
              
              <div className="space-y-4">
                {problems.map((problem, index) => (
                  <div 
                    key={index}
                    className={`bg-[var(--background-50)]/80 backdrop-blur-sm rounded-xl p-4 border border-[var(--accent-300)]/20 transition-all duration-200 hover:shadow-md ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">
                        <AlertTriangle />
                      </div>
                      <p className="text-[var(--text-900)] text-sm sm:text-base">{problem}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Solution Column with Blue Background */}
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-500)]/5 to-[var(--primary-300)]/5"></div>
            <div className="relative p-6 sm:p-8 h-full">
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--primary-500)] mb-6">ATS SkillMatrix Solution</h3>
              
              <div className="space-y-4">
                {solutions.map((solution, index) => (
                  <div 
                    key={index}
                    className={`bg-[var(--background-50)]/80 backdrop-blur-sm rounded-xl p-4 border border-[var(--primary-500)]/20 transition-all duration-200 hover:shadow-md ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">
                        <CheckCircle />
                      </div>
                      <p className="text-[var(--text-900)] text-sm sm:text-base">{solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className={`text-center bg-[var(--background-50)] rounded-xl p-6 sm:p-8 border border-[var(--background-300)] transition-all duration-300 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text-900)] mb-3">
            Transform Your Recruitment Process Today
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-700)] mb-6 max-w-2xl mx-auto">
            Get a free recruitment assessment and discover how ATS SkillMatrix can streamline your hiring with AI-powered matching, assessment, and automation.
          </p>
          <Button
            size="lg"
            className="bg-[var(--primary-500)] text-white rounded-full px-6 sm:px-8 py-3 sm:py-4 text-base font-medium transition-all duration-200 hover:bg-[var(--primary-600)] hover:scale-105 group"
          >
            Get Free Skills Assessment
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  )
}