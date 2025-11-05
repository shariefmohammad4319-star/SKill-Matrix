"use client"

import { AnimatedBeamStandalone } from "@/components/animated-beam-standalone"

export default function AnimatedBeamDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Animated Beam Visualization
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          See how Skill Matrix connects various services through our AI-powered platform
        </p>
      </div>
      
      <div className="w-full flex justify-center">
        <AnimatedBeamStandalone />
      </div>
      
      <div className="mt-12 max-w-2xl text-center">
        <h2 className="text-xl font-semibold text-slate-900 mb-3">
          Seamless Integration
        </h2>
        <p className="text-slate-600">
          Our platform connects all your hiring tools and services through a single intelligent interface, 
          streamlining your recruitment workflow and reducing manual tasks.
        </p>
      </div>
    </div>
  )
}