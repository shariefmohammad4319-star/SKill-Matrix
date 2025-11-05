"use client"

import { useEffect, useRef, useState } from "react"

const FeatureIcon = ({ type }: { type: string }) => {
  const icons = {
    matching: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    assessments: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    scheduling: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    verification: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    offer: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    bulk: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
    ),
  }
  
  return icons[type as keyof typeof icons] || icons.matching
}

export function RedesignedFeaturesSection() {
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

  // Define features for 3x2 grid layout
  const features = [
    {
      id: "matching",
      title: "AI Matching",
      description: "Smart matching that finds the best candidates for each job.",
    },
    {
      id: "assessments",
      title: "Assessments",
      description: "Test candidates with MCQ, voice, video and text tasks.",
    },
    {
      id: "scheduling",
      title: "Scheduling",
      description: "Auto-book interviews with Google Calendar, Zoom or Teams.",
    },
    {
      id: "verification",
      title: "Verification",
      description: "Candidates upload documents, and HR verifies them easily.",
    },
    {
      id: "offer",
      title: "Offer Letter",
      description: "Create, edit, and send offer letters with templates.",
    },
    {
      id: "bulk",
      title: "Bulk Uploads",
      description: "Download bulk resumes to save time.",
    }
  ]

  return (
    <section id="features" ref={sectionRef} className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4">
            Powerful Recruitment Features
          </h2>
          <p className="text-base md:text-lg text-[var(--text-700)] max-w-2xl mx-auto">
            Streamline your hiring process with our comprehensive suite of AI-powered tools.
          </p>
        </div>

        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <div 
              key={feature.id}
              className={`bg-[var(--background-50)] rounded-xl p-6 border border-[var(--background-300)] transition-all duration-200 hover:shadow-lg group ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 mt-1 p-3 rounded-lg ${
                  feature.id === "matching" ? "bg-[var(--primary-500)]/10 text-[var(--primary-500)]" :
                  feature.id === "assessments" ? "bg-[var(--accent-500)]/10 text-[var(--accent-500)]" :
                  feature.id === "scheduling" ? "bg-[#10B981]/10 text-[#10B981]" :
                  feature.id === "verification" ? "bg-[#8B5CF6]/10 text-[#8B5CF6]" :
                  feature.id === "offer" ? "bg-[var(--primary-300)]/10 text-[var(--primary-300)]" :
                  "bg-[var(--accent-300)]/10 text-[var(--accent-300)]"
                }`}>
                  <FeatureIcon type={feature.id} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold text-[var(--text-900)] mb-2 ${
                    feature.id === "matching" ? "group-hover:text-[var(--primary-500)]" :
                    feature.id === "assessments" ? "group-hover:text-[var(--accent-500)]" :
                    feature.id === "scheduling" ? "group-hover:text-[#10B981]" :
                    feature.id === "verification" ? "group-hover:text-[#8B5CF6]" :
                    feature.id === "offer" ? "group-hover:text-[var(--primary-300)]" :
                    "group-hover:text-[var(--accent-300)]"
                  } transition-colors duration-200`}>
                    {feature.title}
                  </h3>
                  <p className="text-[var(--text-700)] text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}