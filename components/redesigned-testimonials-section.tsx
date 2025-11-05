"use client"

import { useEffect, useRef, useState } from "react"
import { TestimonialsColumn } from "@/components/ui/testimonials-column"

export function RedesignedTestimonialsSection() {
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

  const testimonials = [
    {
      text: "We cut screening time from days to minutes. Skill Matrix makes hiring easy.",
      name: "HR Manager",
      role: "Acme",
    },
    {
      text: "Fast tests, clear scores, and auto-scheduling saved our recruiters hours.",
      name: "Talent Lead",
      role: "BetaCorp",
    },
    {
      text: "Templates and verification keep onboarding smooth and fast.",
      name: "People Ops",
      role: "GammaCo",
    },
  ]

  return (
    <section id="testimonials" ref={sectionRef} className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[var(--text-700)] text-sm font-medium tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-[var(--text-900)]/30"></div>
            Success Stories
            <div className="w-8 h-px bg-[var(--text-900)]/30"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4">
            What HR teams say about Skill Matrix
          </h2>
          <p className="text-base md:text-lg text-[var(--text-700)] max-w-2xl mx-auto">
            Discover how leading organizations are transforming their recruitment with AI-powered hiring tools
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className={`relative transition-all duration-300 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex justify-center">
            <TestimonialsColumn 
              testimonials={testimonials} 
              duration={15} 
              className="flex-1 max-w-2xl" 
            />
          </div>
          
          {/* Navigation Controls */}
          <div className="flex justify-center mt-8 space-x-2">
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                className="w-3 h-3 rounded-full bg-[var(--background-300)] hover:bg-[var(--primary-500)] transition-colors duration-300"
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}