"use client"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { TrendingUp, Users, DollarSign, Clock } from "lucide-react"

interface CalculatorInputs {
  teamSize: number
  currentProjectSuccessRate: number
  averageProjectValue: number
  industry: string
}

export function ROICalculatorSection() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    teamSize: 50,
    currentProjectSuccessRate: 70,
    averageProjectValue: 50000,
    industry: "technology",
  })

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("roi-calculator")
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  const getIndustryDefaults = () => {
    const industryDefaults = {
      technology: { avgProjectValue: 75000, maxProjectValue: 500000, successRate: 40, staffingTime: 60, retention: 30 },
      finance: { avgProjectValue: 120000, maxProjectValue: 1000000, successRate: 35, staffingTime: 55, retention: 35 },
      healthcare: { avgProjectValue: 90000, maxProjectValue: 750000, successRate: 45, staffingTime: 70, retention: 40 },
      manufacturing: { avgProjectValue: 60000, maxProjectValue: 400000, successRate: 30, staffingTime: 50, retention: 25 },
      retail: { avgProjectValue: 40000, maxProjectValue: 250000, successRate: 25, staffingTime: 45, retention: 20 },
      consulting: { avgProjectValue: 85000, maxProjectValue: 600000, successRate: 50, staffingTime: 75, retention: 45 },
      default: { avgProjectValue: 50000, maxProjectValue: 300000, successRate: 35, staffingTime: 55, retention: 30 },
    }

    return industryDefaults[inputs.industry as keyof typeof industryDefaults] || industryDefaults.default
  }

  useEffect(() => {
    const defaults = getIndustryDefaults()
    setInputs((prev) => ({ ...prev, averageProjectValue: defaults.avgProjectValue }))
  }, [inputs.industry])

  const industryConfig = getIndustryDefaults()
  const improvements = {
    successRate: industryConfig.successRate,
    staffingTime: industryConfig.staffingTime,
    retention: industryConfig.retention,
  }

  // Current metrics
  const currentSuccessfulProjects = Math.round((inputs.teamSize * inputs.currentProjectSuccessRate) / 100)
  const currentRevenue = currentSuccessfulProjects * inputs.averageProjectValue

  // Improved metrics with Skill Matrix
  const newSuccessRate = inputs.currentProjectSuccessRate * (1 + improvements.successRate / 100)
  const newSuccessfulProjects = Math.round((inputs.teamSize * newSuccessRate) / 100)
  const newRevenue = newSuccessfulProjects * inputs.averageProjectValue

  // Gains
  const additionalSuccessfulProjects = newSuccessfulProjects - currentSuccessfulProjects
  const additionalRevenue = newRevenue - currentRevenue
  const revenueIncrease = ((newRevenue - currentRevenue) / currentRevenue) * 100

  return (
    <section id="roi-calculator" className="py-16 md:py-20 px-4 relative bg-[#f1f1f1]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border border-blue-200 backdrop-blur-sm mb-6">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">ROI Calculator</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 text-balance">
            See your potential{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              workforce optimization
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#111827]/70 max-w-2xl mx-auto text-balance">
            Calculate how much value your organization could generate with optimized workforce management
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Calculator Inputs */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <Card className="p-6 md:p-8 bg-white border border-[#E5E7EB] backdrop-blur-sm shadow-md h-full flex flex-col rounded-xl">
              <h3 className="text-xl md:text-2xl font-semibold text-[#111827] mb-6 md:mb-8">Your Team Metrics</h3>

              <div className="space-y-8 flex-1">
                {/* Industry */}
                <div>
                  <label className="block text-sm font-medium text-[#111827]/70 mb-3">Industry</label>
                  <Select
                    value={inputs.industry}
                    onValueChange={(value) => setInputs((prev) => ({ ...prev, industry: value }))}
                  >
                    <SelectTrigger className="bg-white border border-[#E5E7EB] text-[#111827]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-[#E5E7EB]">
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="consulting">Consulting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Team Size */}
                <div>
                  <label className="block text-sm font-medium text-[#111827]/70 mb-3">
                    Team Size:{" "}
                    <span className="text-[#111827] font-semibold">{inputs.teamSize}</span>
                  </label>
                  <Slider
                    value={[inputs.teamSize]}
                    onValueChange={([value]) => setInputs((prev) => ({ ...prev, teamSize: value }))}
                    max={500}
                    min={5}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>5</span>
                    <span>500</span>
                  </div>
                </div>

                {/* Project Success Rate */}
                <div>
                  <label className="block text-sm font-medium text-[#111827]/70 mb-3">
                    Current Project Success Rate:{" "}
                    <span className="text-[#111827] font-semibold">{inputs.currentProjectSuccessRate}%</span>
                  </label>
                  <Slider
                    value={[inputs.currentProjectSuccessRate]}
                    onValueChange={([value]) => setInputs((prev) => ({ ...prev, currentProjectSuccessRate: value }))}
                    max={100}
                    min={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>10%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Average Project Value */}
                <div>
                  <label className="block text-sm font-medium text-[#111827]/70 mb-3">
                    Average Project Value:{" "}
                    <span className="text-[#111827] font-semibold">€{inputs.averageProjectValue.toLocaleString()}</span>
                  </label>
                  <Slider
                    value={[inputs.averageProjectValue]}
                    onValueChange={([value]) => setInputs((prev) => ({ ...prev, averageProjectValue: value }))}
                    max={industryConfig.maxProjectValue}
                    min={10000}
                    step={10000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>€10K</span>
                    <span>€{industryConfig.maxProjectValue.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex-1"></div>
              </div>

              <div className="mt-6 lg:hidden">
                <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="animate-bounce">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </div>
                  <span className="text-sm text-primary font-medium">Scroll down to see your results</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-700/50">
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-[#111827]/70 mb-3">💡 Industry Insights</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F9FAFB]">
                      <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-sm text-[#111827]/70">
                          <span className="font-medium text-[#111827]">Average improvement:</span> Organizations see{" "}
                          {industryConfig.successRate}% increase in project success rates within 90 days
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F9FAFB]">
                      <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-sm text-[#111827]/70">
                          <span className="font-medium text-[#111827]">Staffing time:</span> Project team formation time reduced by{" "}
                          {industryConfig.staffingTime}% with intelligent matching
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-[#F9FAFB]">
                      <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-sm text-[#111827]/70">
                          <span className="font-medium text-[#111827]">Employee retention:</span> Increases by{" "}
                          {industryConfig.retention}% with personalized development paths
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div
            className={`transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <Card className="p-6 md:p-8 bg-white border border-[#E5E7EB] backdrop-blur-sm shadow-md h-full flex flex-col rounded-xl">
              <h3 className="text-xl md:text-2xl font-semibold text-[#111827] mb-6 md:mb-8">
                Your Potential with Skill Matrix
              </h3>

              <div className="space-y-6 flex-1">
                {/* Current vs New Metrics */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="text-center p-3 md:p-4 rounded-lg bg-[#F3F4F6]">
                    <div className="text-xs md:text-sm text-[#111827]/70 mb-1">Current</div>
                    <div className="text-xl md:text-2xl font-bold text-[#111827]">{currentSuccessfulProjects}</div>
                    <div className="text-xs text-[#111827]/70">successful projects</div>
                  </div>
                  <div className="text-center p-3 md:p-4 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/20">
                    <div className="text-xs md:text-sm text-[#2563EB] mb-1">With Skill Matrix</div>
                    <div className="text-xl md:text-2xl font-bold text-[#2563EB]">{newSuccessfulProjects}</div>
                    <div className="text-xs text-[#2563EB]">successful projects</div>
                  </div>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 md:w-5 md:h-5 text-[#2563EB]" />
                      <span className="text-sm md:text-base text-[#111827]">Additional Successful Projects</span>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-[#2563EB]">+{additionalSuccessfulProjects}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-[#2563EB]" />
                      <span className="text-sm md:text-base text-[#111827]">Additional Value</span>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-[#2563EB]">
                      €{additionalRevenue.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-[#2563EB]" />
                      <span className="text-sm md:text-base text-[#111827]">Value Increase</span>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-[#2563EB]">+{revenueIncrease.toFixed(1)}%</span>
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 md:w-5 md:h-5 text-[#2563EB]" />
                      <span className="text-sm md:text-base text-[#111827]">Staffing Time</span>
                    </div>
                    <span className="text-lg md:text-xl font-bold text-[#2563EB]">{improvements.staffingTime}% faster</span>
                  </div>
                </div>

                {/* Annual Projection */}
                <div className="mt-6 md:mt-8 p-4 md:p-6 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                  <div className="text-center">
                    <div className="text-xs md:text-sm text-[#111827]/70 mb-2">Projected Annual Value Increase</div>
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2563EB] mb-2">
                      €{(additionalRevenue * 12).toLocaleString()}
                    </div>
                    <div className="text-xs md:text-sm text-[#111827]/70">
                      Based on your current metrics and industry benchmarks
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 md:mt-16 transition-all duration-700 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-sm text-gray-400 mt-4">* Results based on industry averages and may vary by business</p>
        </div>
      </div>
    </section>
  )
}
