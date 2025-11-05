"use client"

import React, { forwardRef, useRef } from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

// Circle component for the animated beam
const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex size-12 items-center justify-center rounded-full border-2 bg-white p-3 shadow-lg",
        className
      )}
    >
      {children}
    </div>
  )
})

Circle.displayName = "Circle"

// AnimatedBeam component
interface AnimatedBeamProps {
  className?: string
  containerRef: React.RefObject<HTMLElement>
  fromRef: React.RefObject<HTMLElement>
  toRef: React.RefObject<HTMLElement>
  curvature?: number
  reverse?: boolean
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  delay?: number
  duration?: number
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
}

const AnimatedBeam: React.FC<AnimatedBeamProps> = ({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = Math.random() * 3 + 4,
  delay = 0,
  pathColor = "gray",
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = "#ffaa40",
  gradientStopColor = "#9c40ff",
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}) => {
  const id = Math.random().toString(36).substring(2, 9)
  const [pathD, setPathD] = React.useState("")
  const [svgDimensions, setSvgDimensions] = React.useState({ width: 0, height: 0 })

  // Calculate the gradient coordinates based on the reverse prop
  const gradientCoordinates = reverse
    ? {
        x1: ["90%", "-10%"],
        x2: ["100%", "0%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      }
    : {
        x1: ["10%", "110%"],
        x2: ["0%", "100%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      }

  React.useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const rectA = fromRef.current.getBoundingClientRect()
        const rectB = toRef.current.getBoundingClientRect()

        const svgWidth = containerRect.width
        const svgHeight = containerRect.height
        setSvgDimensions({ width: svgWidth, height: svgHeight })

        const startX =
          rectA.left - containerRect.left + rectA.width / 2 + startXOffset
        const startY =
          rectA.top - containerRect.top + rectA.height / 2 + startYOffset
        const endX =
          rectB.left - containerRect.left + rectB.width / 2 + endXOffset
        const endY =
          rectB.top - containerRect.top + rectB.height / 2 + endYOffset

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    // Initialize ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      updatePath()
    })

    // Observe the container element
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    // Call the updatePath initially to set the initial path
    updatePath()

    // Clean up the observer on component unmount
    return () => {
      resizeObserver.disconnect()
    }
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute left-0 top-0 transform-gpu stroke-2",
        className
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits={"userSpaceOnUse"}
          initial={false}
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1], // https://easings.net/#easeOutExpo
            repeat: Infinity,
            repeatDelay: 0,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0"></stop>
          <stop stopColor={gradientStartColor}></stop>
          <stop offset="32.5%" stopColor={gradientStopColor}></stop>
          <stop
            offset="100%"
            stopColor={gradientStopColor}
            stopOpacity="0"
          ></stop>
        </motion.linearGradient>
      </defs>
    </svg>
  )
}

// Icons for the animated beam representing the Skill Matrix workflow
const Icons = {
  // Document upload (resumes and JDs)
  documentUpload: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14,2 14,8 20,8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10,9 9,9 8,9" />
    </svg>
  ),
  
  // AI matching and ATS scoring
  aiMatching: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z" />
      <path d="M18 8C19.1 8 20 8.9 20 10C20 11.1 19.1 12 18 12C16.9 12 16 11.1 16 10C16 8.9 16.9 8 18 8Z" />
      <path d="M6 14C7.1 14 8 14.9 8 16C8 17.1 7.1 18 6 18C4.9 18 4 17.1 4 16C4 14.9 4.9 14 6 14Z" />
      <path d="M18 16C19.1 16 20 16.9 20 18C20 19.1 19.1 20 18 20C16.9 20 16 19.1 16 18C16 16.9 16.9 16 18 16Z" />
      <path d="M6 6C7.1 6 8 6.9 8 8C8 9.1 7.1 10 6 10C4.9 10 4 9.1 4 8C4 6.9 4.9 6 6 6Z" />
      <path d="M12 14C13.1 14 14 14.9 14 16C14 17.1 13.1 18 12 18C10.9 18 10 17.1 10 16C10 14.9 10.9 14 12 14Z" />
      <path d="M12 8L14 10L18 6" />
      <path d="M12 16L14 18L18 14" />
      <path d="M6 10L8 12L12 8" />
    </svg>
  ),
  
  // AI assessment
  aiAssessment: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
      <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <path d="M12 2v2" />
      <path d="M12 22v-2" />
      <path d="m17 20.66-1-1.73" />
      <path d="m11 10.27-2.5-4.33" />
      <path d="m6.2 17.92 2.5-4.33" />
      <path d="m17.8 6.08-2.5 4.33" />
      <path d="m22 12h-2" />
    </svg>
  ),
  
  // Candidate reports
  candidateReports: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  
  // AI scheduling interviews
  aiScheduling: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </svg>
  ),
  
  // AI verification
  aiVerification: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9.5 9h5L12 12z" />
    </svg>
  ),
  
  // Offer letter
  offerLetter: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21.2 8.4c.5.38.8.97.8 1.6v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9c.63 0 1.22.3 1.6.8l3.6 4.2Z" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </svg>
  ),
}

// Standalone Animated Beam component for Skill Matrix workflow
export function AnimatedBeamStandalone() {
  const containerRef = useRef<HTMLDivElement>(null)
  const div1Ref = useRef<HTMLDivElement>(null)
  const div2Ref = useRef<HTMLDivElement>(null)
  const div3Ref = useRef<HTMLDivElement>(null)
  const div4Ref = useRef<HTMLDivElement>(null)
  const div5Ref = useRef<HTMLDivElement>(null)
  const div6Ref = useRef<HTMLDivElement>(null)
  const div7Ref = useRef<HTMLDivElement>(null)

  return (
    <div className="relative flex items-center justify-center w-full min-h-screen py-8">
      <div 
        ref={containerRef} 
        className="relative w-full max-w-6xl h-[550px] flex items-center justify-center bg-[var(--background-50)] rounded-2xl border border-[var(--background-200)] shadow-xl p-8 mx-auto overflow-hidden"
      >
        {/* Background for the animated beam visualization */}
        <div className="absolute inset-0 bg-[var(--background-50)] rounded-2xl"></div>
        
        {/* Animated beams for Skill Matrix workflow - moved to the back */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div1Ref}
            toRef={div2Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={-50}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div2Ref}
            toRef={div3Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={-50}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div3Ref}
            toRef={div4Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={50}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div4Ref}
            toRef={div5Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={-50}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div5Ref}
            toRef={div6Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={50}
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={div6Ref}
            toRef={div7Ref}
            duration={3}
            gradientStartColor="var(--primary-500)"
            gradientStopColor="var(--accent-500)"
            curvature={-50}
          />
        </div>
        
        {/* Circles for the Skill Matrix workflow - moved to the front */}
        <div className="absolute top-2/5 left-1/12 z-10 flex flex-col items-center">
          <Circle ref={div1Ref} className="bg-[var(--primary-500)] border-0">
            <Icons.documentUpload />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">Document Upload</span>
        </div>
        <div className="absolute top-2/5 left-3/12 z-10 flex flex-col items-center">
          <Circle ref={div2Ref} className="size-16 bg-gradient-to-r from-[var(--primary-500)] to-[var(--accent-500)] border-0">
            <Icons.aiMatching />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">AI Matching & ATS Scoring</span>
        </div>
        <div className="absolute top-1/6 left-5/12 z-10 flex flex-col items-center">
          <Circle ref={div3Ref} className="bg-[var(--secondary-500)] border-0">
            <Icons.aiAssessment />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">AI Assessment</span>
        </div>
        <div className="absolute top-5/6 left-5/12 z-10 flex flex-col items-center">
          <Circle ref={div4Ref} className="bg-[var(--accent-400)] border-0">
            <Icons.candidateReports />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">Candidate Reports</span>
        </div>
        <div className="absolute top-1/6 right-3/12 z-10 flex flex-col items-center">
          <Circle ref={div5Ref} className="bg-[var(--primary-400)] border-0">
            <Icons.aiScheduling />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">AI Scheduling</span>
        </div>
        <div className="absolute top-5/6 right-3/12 z-10 flex flex-col items-center">
          <Circle ref={div6Ref} className="bg-[var(--secondary-600)] border-0">
            <Icons.aiVerification />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">AI Verification</span>
        </div>
        <div className="absolute top-2/5 right-1/12 z-10 flex flex-col items-center">
          <Circle ref={div7Ref} className="bg-[var(--primary-700)] border-0">
            <Icons.offerLetter />
          </Circle>
          <span className="mt-2 text-xs font-medium text-center text-[var(--text-700)] w-24 break-words">Offer Letter</span>
        </div>
      </div>
    </div>
  )
}