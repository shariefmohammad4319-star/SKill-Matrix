"use client"

import { useEffect, useRef, useState } from "react"

const MCQIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)

const VoiceIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
)

const VideoIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
)

export function AssessmentSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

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

  // Auto-rotate steps
  useEffect(() => {
    if (!isVisible) return
    
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 3)
    }, 4000)

    return () => clearInterval(interval)
  }, [isVisible])

  const steps = [
    {
      id: 1,
      title: "MCQ Test",
      description: "Quick knowledge check for every candidate.",
      icon: <MCQIcon />
    },
    {
      id: 2,
      title: "Voice Assessment",
      description: "Short spoken answers to understand communication.",
      icon: <VoiceIcon />
    },
    {
      id: 3,
      title: "Video Interview",
      description: "Record a brief video to evaluate presence and confidence.",
      icon: <VideoIcon />
    }
  ]

  return (
    <section ref={sectionRef} className="py-16 px-4 sm:px-6 bg-[var(--background-50)]">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4">
            Simple, Effective Candidate Assessment
          </h2>
          <p className="text-base md:text-lg text-[var(--text-700)] max-w-2xl mx-auto">
            Evaluate candidates through a streamlined three-step process designed for efficiency and insight.
          </p>
        </div>

        {/* Timeline Container */}
        <div 
          className={`relative transition-all duration-300 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Progress Line */}
          <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-[var(--background-300)] transform -translate-x-1/2"></div>
          
          {/* Steps */}
          <div className="relative space-y-12">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className="relative flex items-start gap-6 group"
                onMouseEnter={() => setActiveStep(index)}
              >
                {/* Step Number Circle */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                  activeStep === index 
                    ? "bg-[var(--primary-500)] border-[var(--primary-500)] text-white scale-110" 
                    : "bg-[var(--background-50)] border-[var(--background-300)] text-[var(--text-900)]"
                }`}>
                  <span className="text-lg font-bold">{step.id}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className={`p-6 rounded-xl transition-all duration-200 ${
                    activeStep === index 
                      ? "bg-[var(--background-50)] border border-[var(--primary-500)] shadow-lg" 
                      : "bg-[var(--background-50)] border border-[var(--background-300)]"
                  }`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${
                        activeStep === index 
                          ? "bg-[var(--primary-500)]/10 text-[var(--primary-500)]" 
                          : "bg-[var(--background-100)] text-[var(--text-900)]"
                      }`}>
                        {step.icon}
                      </div>
                      <h3 className={`text-xl font-bold ${
                        activeStep === index 
                          ? "text-[var(--primary-500)]" 
                          : "text-[var(--text-900)]"
                      }`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[var(--text-700)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeStep === index 
                  ? "bg-[var(--primary-500)] scale-125" 
                  : "bg-[var(--background-300)]"
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}