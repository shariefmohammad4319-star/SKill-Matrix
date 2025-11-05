"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

const AnimatedJDBuilderDemo = ({ isActive }: { isActive: boolean }) => {
  const [fields, setFields] = useState([
    { label: "Job Title", filled: false },
    { label: "Department", filled: false },
    { label: "Requirements", filled: false },
    { label: "Responsibilities", filled: false },
  ])

  useEffect(() => {
    if (!isActive) return

    fields.forEach((_, index) => {
      setTimeout(() => {
        setFields((prev) =>
          prev.map((field, i) => (i === index ? { ...field, filled: true } : field))
        )
      }, index * 600)
    })
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-60">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">JD Form Builder</div>
      </div>
      
      <div className="space-y-2">
        {fields.map((field, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${field.filled ? "bg-green-500" : "bg-gray-300"}`} />
            <span className={`text-xs ${field.filled ? "text-gray-700" : "text-gray-400"}`}>
              {field.label}
            </span>
            {field.filled && (
              <svg className="w-3 h-3 text-green-500 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

const AnimatedJobStorageDemo = ({ isActive }: { isActive: boolean }) => {
  const [jobs, setJobs] = useState([
    { title: "Frontend Developer", status: "active" },
    { title: "Backend Engineer", status: "draft" },
    { title: "UX Designer", status: "closed" },
  ])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-60">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Job File Storage</div>
      </div>
      
      <div className="space-y-2">
        {jobs.map((job, i) => (
          <div key={i} className="flex items-center gap-2 p-2 rounded bg-white">
            <div className={`w-2 h-2 rounded-full ${
              job.status === "active" ? "bg-green-500" : 
              job.status === "draft" ? "bg-yellow-500" : "bg-red-500"
            }`} />
            <span className="text-xs text-gray-700 flex-1 truncate">{job.title}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded ${
              job.status === "active" ? "bg-green-100 text-green-800" : 
              job.status === "draft" ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800"
            }`}>
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const AnimatedSearchDemo = ({ isActive }: { isActive: boolean }) => {
  const [searching, setSearching] = useState(false)
  const [results, setResults] = useState(0)

  useEffect(() => {
    if (!isActive) return

    const timer = setTimeout(() => {
      setSearching(true)
      setTimeout(() => {
        setResults(24)
      }, 1500)
    }, 500)

    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-60">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Intelligent Search</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full">
        {!searching ? (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-2">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="text-xs text-gray-500">Enter search query</div>
          </div>
        ) : results === 0 ? (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-2 animate-pulse">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div className="text-xs text-blue-600 font-medium">Searching...</div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mb-2">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-xs text-green-600 font-medium">{results} results found</div>
            <div className="text-xs text-gray-500 mt-1">Query-based filtering applied</div>
          </div>
        )}
      </div>
    </div>
  )
}

const AnimatedBulkOperationsDemo = ({ isActive }: { isActive: boolean }) => {
  const [operation, setOperation] = useState<"idle" | "resumes" | "reports" | "complete">("idle")

  useEffect(() => {
    if (!isActive) return

    const sequence = () => {
      setOperation("resumes")
      setTimeout(() => {
        setOperation("reports")
        setTimeout(() => {
          setOperation("complete")
        }, 1500)
      }, 1500)
    }

    const timer = setTimeout(sequence, 500)
    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-60">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Bulk Operations</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full">
        {operation === "idle" && (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-2">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
            </div>
            <div className="text-xs text-gray-500">Select bulk operation</div>
          </div>
        )}
        
        {operation === "resumes" && (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-2 animate-pulse">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
            </div>
            <div className="text-xs text-blue-600 font-medium">Downloading 12 resumes...</div>
          </div>
        )}
        
        {operation === "reports" && (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center mb-2 animate-pulse">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-xs text-purple-600 font-medium">Merging reports...</div>
          </div>
        )}
        
        {operation === "complete" && (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mb-2">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-xs text-green-600 font-medium">Download complete!</div>
            <div className="text-xs text-gray-500 mt-1">12 files downloaded</div>
          </div>
        )}
      </div>
    </div>
  )
}

const advancedFeatures = [
  {
    title: "JD Creation Module",
    description:
      "In-app JD creation with document upload functionality, job file storage, and dashboard view with form builder.",
    demo: AnimatedJDBuilderDemo,
  },
  {
    title: "Job File Storage",
    description:
      "Centralized job file storage with dashboard view for easy management and tracking of all job postings.",
    demo: AnimatedJobStorageDemo,
  },
  {
    title: "Intelligent Search",
    description:
      "Query-based filtering and indexing for better performance with intelligent search functionality.",
    demo: AnimatedSearchDemo,
  },
  {
    title: "Bulk Operations",
    description:
      "Bulk Resume Download and Bulk Report + Resume Download to combine candidate reports and resumes into unified documents.",
    demo: AnimatedBulkOperationsDemo,
  },
]

export function AdvancedFeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeDemo, setActiveDemo] = useState<number | null>(null)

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
    <section id="advanced-features" ref={sectionRef} className="relative z-10">
      <div className="bg-[#fafafa] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-slate-200 rounded-full animate-float"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i * 0.5}s`,
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div
            className={`text-center mb-12 sm:mb-20 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#10B981] border border-[#10B981] text-white text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
              </svg>
              Advanced Features
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111827] text-balance mb-4 sm:mb-6">
              Powerful{" "}
              <span className="bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
                Recruitment Tools
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#111827]/70 max-w-3xl mx-auto font-light leading-relaxed">
              Advanced features for efficient job management, candidate evaluation, and team collaboration.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {advancedFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group transition-all duration-1000`}
                style={{
                  transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms",
                }}
                onMouseEnter={() => setActiveDemo(index)}
                onMouseLeave={() => setActiveDemo(null)}
              >
                <div className="bg-white rounded-xl p-6 h-full shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-gray-200 hover:border-emerald-200">
                  <div className="mb-4">
                    <feature.demo isActive={activeDemo === index || isVisible} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[#111827]/70 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}