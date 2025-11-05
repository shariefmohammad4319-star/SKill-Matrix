"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

const AnimatedMatchingDemo = ({ isActive }: { isActive: boolean }) => {
  const [candidates, setCandidates] = useState([
    { id: 1, name: "Candidate Profile", status: "good", match: 0 },
    { id: 2, name: "Applicant Record", status: "good", match: 0 },
    { id: 3, name: "Talent Profile", status: "good", match: 0 },
  ])

  useEffect(() => {
    if (!isActive) return

    // Animate candidate matching
    candidates.forEach((_, index) => {
      setTimeout(() => {
        const targetMatch = [92, 76, 84][index]
        const interval = setInterval(() => {
          setCandidates((prev) =>
            prev.map((candidate, i) => {
              if (i === index && candidate.match < targetMatch) {
                const newMatch = Math.min(candidate.match + 8, targetMatch)
                const status = newMatch >= 85 ? "excellent" : newMatch >= 70 ? "good" : "good"
                return { ...candidate, match: newMatch, status }
              }
              return candidate
            })
          )
        }, 100)

        setTimeout(() => clearInterval(interval), 800)
      }, index * 400)
    })
  }, [isActive])

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 h-52 flex flex-col">
      {/* Candidate Matching */}
      <div className="flex-1 overflow-hidden">
        <div className="text-xs text-gray-500 mb-4 font-medium">Matching Candidates</div>
        <div className="space-y-3">
          {candidates.map((candidate, index) => (
            <div 
              key={candidate.id}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    candidate.status === "excellent" ? "bg-green-100 text-green-600" :
                    candidate.status === "good" ? "bg-blue-100 text-blue-600" :
                    "bg-blue-100 text-blue-600"
                  }`}>
                    {candidate.status === "processing" ? (
                      <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-sm font-medium text-gray-800 truncate">{candidate.name}</h4>
                    {candidate.match > 0 && (
                      <span className="text-xs font-semibold">
                        {candidate.match}%
                      </span>
                    )}
                  </div>
                  
                  {candidate.match > 0 && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            candidate.status === "excellent" ? "bg-green-500" :
                            candidate.status === "good" ? "bg-blue-500" :
                            "bg-yellow-500"
                          }`}
                          style={{ width: `${candidate.match}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const AnimatedTestPlatformDemo = ({ isActive }: { isActive: boolean }) => {
  const [testStatus, setTestStatus] = useState<"idle" | "mcq" | "voice" | "video" | "text" | "complete">("idle")
  const [scores, setScores] = useState({ mcq: 0, voice: 0, video: 0, text: 0 })

  useEffect(() => {
    if (!isActive) return

    const runTestSequence = () => {
      setTestStatus("mcq")
      const mcqInterval = setInterval(() => {
        setScores((prev) => {
          const newScore = Math.min(prev.mcq + 5, 40)
          if (newScore === 40) {
            clearInterval(mcqInterval)
            setTimeout(() => {
              setTestStatus("voice")
              const voiceInterval = setInterval(() => {
                setScores((prev) => {
                  const newScore = Math.min(prev.voice + 2, 10)
                  if (newScore === 10) {
                    clearInterval(voiceInterval)
                    setTimeout(() => {
                      setTestStatus("video")
                      const videoInterval = setInterval(() => {
                        setScores((prev) => {
                          const newScore = Math.min(prev.video + 2, 10)
                          if (newScore === 10) {
                            clearInterval(videoInterval)
                            setTimeout(() => {
                              setTestStatus("text")
                              const textInterval = setInterval(() => {
                                setScores((prev) => {
                                  const newScore = Math.min(prev.text + 8, 80)
                                  if (newScore === 80) {
                                    clearInterval(textInterval)
                                    setTimeout(() => setTestStatus("complete"), 500)
                                  }
                                  return { ...prev, text: newScore }
                                })
                              }, 50)
                            }, 500)
                          }
                          return { ...prev, video: newScore }
                        })
                      }, 50)
                    }, 500)
                  }
                  return { ...prev, voice: newScore }
                })
              }, 50)
            }, 500)
          }
          return { ...prev, mcq: newScore }
        })
      }, 50)
    }

    const timer = setTimeout(runTestSequence, 500)
    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-40">
      <div className="grid grid-cols-2 gap-2 h-full">
        <div className={`p-2 rounded flex flex-col items-center justify-center transition-all ${
          testStatus === "mcq" ? "bg-blue-100 border-2 border-blue-300" : "bg-white"
        }`}>
          <div className="text-xs font-medium mb-1 text-gray-600">MCQ</div>
          <div className="text-xl font-bold text-blue-600">{scores.mcq}%</div>
        </div>
        <div className={`p-2 rounded flex flex-col items-center justify-center transition-all ${
          testStatus === "voice" ? "bg-green-100 border-2 border-green-300" : "bg-white"
        }`}>
          <div className="text-xs font-medium mb-1 text-gray-600">Voice</div>
          <div className="text-xl font-bold text-green-600">{scores.voice}%</div>
        </div>
        <div className={`p-2 rounded flex flex-col items-center justify-center transition-all ${
          testStatus === "video" ? "bg-purple-100 border-2 border-purple-300" : "bg-white"
        }`}>
          <div className="text-xs font-medium mb-1 text-gray-600">Video</div>
          <div className="text-xl font-bold text-purple-600">{scores.video}%</div>
        </div>
        <div className={`p-2 rounded flex flex-col items-center justify-center transition-all ${
          testStatus === "text" ? "bg-orange-100 border-2 border-orange-300" : "bg-white"
        }`}>
          <div className="text-xs font-medium mb-1 text-gray-600">Text</div>
          <div className="text-xl font-bold text-orange-600">{scores.text}%</div>
        </div>
      </div>
      <div className="text-center mt-2">
        <div className="text-xs text-gray-500 font-medium">40% MCQ + 60% Combined Assessment</div>
      </div>
    </div>
  )
}

const AnimatedSchedulingDemo = ({ isActive }: { isActive: boolean }) => {
  const [scheduled, setScheduled] = useState(false)
  const [time, setTime] = useState("")

  useEffect(() => {
    if (!isActive) return

    const timer = setTimeout(() => {
      setScheduled(true)
      setTime("10:30 AM")
    }, 1500)

    return () => clearTimeout(timer)
  }, [isActive])

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-60 flex flex-col items-center justify-center">
      <div className="text-center mb-3">
        <div className="text-sm font-medium text-gray-700 mb-1">Candidate Test Scheduling</div>
        <div className="text-xs text-gray-500">48-hour access window</div>
      </div>
      
      {!scheduled ? (
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-2">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="text-xs text-gray-500">Select time slot</div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mb-2">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="text-xs text-green-600 font-medium">Scheduled for {time}</div>
          <div className="text-xs text-gray-500 mt-1">Dashboard monitoring active</div>
        </div>
      )}
    </div>
  )
}

const AnimatedJobPostingDemo = ({ isActive }: { isActive: boolean }) => {
  const [posted, setPosted] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  useEffect(() => {
    if (!isActive) return

    const timer = setTimeout(() => {
      setPosted(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [isActive])

  const copyLink = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
  }

  return (
    <div className="bg-gray-100 rounded-lg p-4 h-32">
      <div className="text-center mb-2">
        <div className="text-sm font-medium text-gray-700">External Job Posting</div>
      </div>
      
      {!posted ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <div className="text-xs text-gray-500">Create public posting</div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="bg-white rounded p-2">
            <div className="text-xs font-medium text-gray-700 truncate">Senior Frontend Developer</div>
            <div className="text-xs text-gray-500">Remote Position</div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 bg-white rounded p-2 flex items-center">
              <div className="text-xs text-gray-500 truncate">bit.ly/job-12345</div>
            </div>
            <Button 
              size="sm" 
              className="h-6 text-xs px-2"
              onClick={copyLink}
            >
              {linkCopied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <div className="text-xs text-green-600 text-center">✓ Public link generated</div>
        </div>
      )}
    </div>
  )
}

const atsFeatures = [
  {
    title: "ATS Matching",
    description:
      "Supports multiple resumes with single Job Description (JD) and provides intelligent AI-based candidate-job matching scores.",
    demo: AnimatedMatchingDemo,
  },
  {
    title: "Test Scheduling",
    description:
      "Allows manual test scheduling for candidates with 48-hour test access window and dashboard monitoring.",
    demo: AnimatedSchedulingDemo,
  },
]

export function ATSFeaturesSection() {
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
    <section id="ats-features" ref={sectionRef} className="relative z-10">
      <div className="bg-[var(--background-50)] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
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
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--primary-500)] border border-[var(--primary-500)] text-white text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7H1V9H3V15H1V17H3V21C3 22.11 3.89 23 5 23H19C20.11 23 21 22.11 21 21V17H23V15H21V9H23ZM19 9V15H5V9H19ZM7.5 11.5C7.5 10.67 8.17 10 9 10S10.5 10.67 10.5 11.5 9.83 13 9 13 7.5 12.33 7.5 11.5ZM13.5 11.5C13.5 10.67 14.17 10 15 10S16.5 10.67 16.5 11.5 15.83 13 15 13 13.5 12.33 13.5 11.5ZM12 16C13.11 16 14.08 16.59 14.71 17.5H9.29C9.92 16.59 10.89 16 12 16Z" />
              </svg>
              ATS & SkillMatrix Features
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-900)] text-balance mb-4 sm:mb-6">
              Comprehensive Recruitment{" "}
              <span className="bg-gradient-to-r from-[var(--primary-500)] to-[var(--primary-300)] bg-clip-text text-transparent">
                Management Platform
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[var(--text-700)] max-w-3xl mx-auto font-light leading-relaxed">
              Streamline your hiring process with AI-powered candidate matching, intelligent testing, and automated workflows.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {atsFeatures.map((feature, index) => (
              <div
                key={index}
                className={`group transition-all duration-1000`}
                style={{
                  transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms",
                }}
                onMouseEnter={() => setActiveDemo(index)}
                onMouseLeave={() => setActiveDemo(null)}
              >
                <div className="bg-white rounded-xl p-6 h-full shadow-md hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-gray-200 hover:border-blue-200">
                  <div className="mb-4">
                    <feature.demo isActive={activeDemo === index || isVisible} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-[var(--text-700)] text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}