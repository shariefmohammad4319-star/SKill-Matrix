"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

const AnimatedInterviewSchedulingDemo = ({ isActive }: { isActive: boolean }) => {
  const [scheduled, setScheduled] = useState(false)
  const [platform, setPlatform] = useState("")

  useEffect(() => {
    if (!isActive) return

    const timer = setTimeout(() => {
      setScheduled(true)
      setPlatform("Google Calendar")
    }, 1500)

    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-48">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700 mb-1">Interview Scheduling</div>
        <div className="text-xs text-gray-500">Google Calendar, Zoom, Teams</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full">
        {!scheduled ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-xs text-gray-500 text-center px-1">Select platform & time</div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-xs text-green-600 font-medium text-center px-1">Scheduled via {platform}</div>
            <div className="text-xs text-gray-500 mt-1 text-center px-1">Interview marked as completed</div>
          </div>
        )}
      </div>
    </div>
  )
}

const AnimatedDocumentVerificationDemo = ({ isActive }: { isActive: boolean }) => {
  const [documents, setDocuments] = useState([
    { name: "ID Proof", status: "pending" },
    { name: "Degree Certificate", status: "pending" },
    { name: "Experience Letter", status: "pending" },
  ])

  useEffect(() => {
    if (!isActive) return

    documents.forEach((_, index) => {
      setTimeout(() => {
        setDocuments((prev) =>
          prev.map((doc, i) => (i === index ? { ...doc, status: "verified" } : doc))
        )
      }, index * 800)
    })
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-48">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Document Verification</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full">
        <div className="space-y-2 w-full">
          {documents.map((doc, i) => (
            <div key={i} className="flex items-center gap-2 p-2 rounded bg-white">
              <div className={`w-2 h-2 rounded-full ${
                doc.status === "verified" ? "bg-green-500" : "bg-yellow-500"
              }`} />
              <span className="text-xs text-gray-700 flex-1">{doc.name}</span>
              {doc.status === "verified" && (
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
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
    </div>
  )
}

const AnimatedOfferLetterDemo = ({ isActive }: { isActive: boolean }) => {
  const [offerStatus, setOfferStatus] = useState<"idle" | "generating" | "editing" | "sent">("idle")

  useEffect(() => {
    if (!isActive) return

    const sequence = () => {
      setOfferStatus("generating")
      setTimeout(() => {
        setOfferStatus("editing")
        setTimeout(() => {
          setOfferStatus("sent")
        }, 2000)
      }, 1500)
    }

    const timer = setTimeout(sequence, 500)
    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-48">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Offer Letter Management</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full">
        {offerStatus === "idle" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-xs text-gray-500">Generate offer letter</div>
          </div>
        )}
        
        {offerStatus === "generating" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-1 animate-pulse">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <div className="text-xs text-blue-600 font-medium">Generating template...</div>
          </div>
        )}
        
        {offerStatus === "editing" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div className="text-xs text-yellow-600 font-medium">Editing template</div>
          </div>
        )}
        
        {offerStatus === "sent" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-xs text-green-600 font-medium">Sent to candidate</div>
            <div className="text-xs text-gray-500 mt-1">✓ HR copy sent</div>
          </div>
        )}
      </div>
    </div>
  )
}

const AnimatedPostInterviewActionsDemo = ({ isActive }: { isActive: boolean }) => {
  const [action, setAction] = useState<"idle" | "selected" | "rejected">("idle")

  useEffect(() => {
    if (!isActive) return

    const timer = setTimeout(() => {
      setAction("selected")
      setTimeout(() => {
        setAction("rejected")
        setTimeout(() => {
          setAction("selected")
        }, 2000)
      }, 2000)
    }, 1000)

    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-48">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">Post-Interview Actions</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-full space-y-2">
        {action === "idle" && (
          <div className="text-xs text-gray-500">Processing interview results...</div>
        )}
        
        {action === "selected" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-xs text-green-600 font-medium">Candidate Selected</div>
            <div className="text-xs text-gray-500">Sending selection invite...</div>
          </div>
        )}
        
        {action === "rejected" && (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center mb-1">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="text-xs text-red-600 font-medium">Candidate Rejected</div>
            <div className="text-xs text-gray-500">Sending rejection email...</div>
          </div>
        )}
      </div>
    </div>
  )
}

const interviewFeatures = [
  {
    title: "Interview Scheduling",
    description:
      "Second Phase Interview scheduling through Google Calendar, Zoom, and Teams with completion status marking.",
    demo: AnimatedInterviewSchedulingDemo,
  },
  {
    title: "Document Verification",
    description:
      "Candidates upload required documents and HR verifies them before proceeding with the hiring process.",
    demo: AnimatedDocumentVerificationDemo,
  },
  {
    title: "Offer Letter Management",
    description:
      "Generates offer letters using predefined editable templates with inline editing and customization.",
    demo: AnimatedOfferLetterDemo,
  },
  {
    title: "Post-Interview Actions",
    description:
      "On selection: Sends selection invites and requests for document upload. On rejection: Sends custom rejection emails with reasons.",
    demo: AnimatedPostInterviewActionsDemo,
  },
]

export function InterviewPhaseSection() {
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
    <section id="interview-phase" ref={sectionRef} className="relative z-10">
      <div className="bg-[#f1f1f1] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#E9681D] border border-[#E9681D] text-white text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
              </svg>
              Interview Phase 2 Enhancements
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111827] text-balance mb-4 sm:mb-6">
              Streamlined Hiring{" "}
              <span className="bg-gradient-to-r from-[#E9681D] to-[#F59E0B] bg-clip-text text-transparent">
                Workflow Management
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#111827]/70 max-w-3xl mx-auto font-light leading-relaxed">
              Automate post-interview processes with intelligent scheduling, document verification, and offer letter management.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {interviewFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group transition-all duration-1000`}
                style={{
                  transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms",
                }}
                onMouseEnter={() => setActiveDemo(index)}
                onMouseLeave={() => setActiveDemo(null)}
              >
                <div className="bg-white rounded-xl p-6 h-full shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-gray-200 hover:border-orange-200">
                  <div className="mb-4">
                    <feature.demo isActive={activeDemo === index || isVisible} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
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