"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".fade-in-element")
            elements.forEach((element, index) => {
              setTimeout(() => {
                element.classList.add("animate-fade-in-up")
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-6 px-4 sm:px-6 lg:px-8 bg-[var(--background-50)]">
      <div className="relative max-w-4xl mx-auto">
        <div className="fade-in-element opacity-0 translate-y-8 transition-all duration-1000 ease-out text-center p-6 md:p-8 rounded-xl border border-[var(--background-300)] bg-[var(--background-50)]">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-[var(--text-900)] mb-4 text-balance leading-tight">
            Start hiring better, today
          </h3>
          <p className="text-lg text-[var(--text-700)] mb-6 max-w-2xl mx-auto leading-relaxed">
            Get a free demo and see how Skill Matrix speeds up your hiring process.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group inline-flex items-center gap-3 px-8 py-4 md:px-12 md:py-6 bg-[var(--accent-500)] text-white rounded-full font-semibold text-base md:text-lg hover:bg-[var(--accent-500)]/90 transition-all duration-300 hover:scale-105 shadow-lg animate-subtle-glow">
              Request Demo
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <button className="group inline-flex items-center gap-3 px-8 py-4 md:px-12 md:py-6 bg-[var(--background-50)] text-[var(--accent-500)] border-2 border-[var(--accent-500)] rounded-full font-semibold text-base md:text-lg hover:bg-[var(--accent-500)] hover:text-white transition-all duration-300 hover:scale-105 shadow-lg">
              Watch Demo
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
