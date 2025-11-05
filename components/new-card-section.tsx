"use client"

import CardSwap from "@/components/CardSwap"
import { Card } from "@/components/CardSwap"

export function NewCardSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[var(--background-50)]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-900)] mb-4">
            AI-Powered Hiring Solutions
          </h2>
          <p className="text-base md:text-lg text-[var(--text-700)] max-w-2xl mx-auto">
            Discover how our platform can transform your recruitment process with cutting-edge technology and innovative features.
          </p>
        </div>
        
        <div className="relative h-[350px] w-full max-w-xl mx-auto">
          <CardSwap 
            width="100%" 
            height={280}
            cardDistance={30}
            verticalDistance={35}
            delay={4000}
            pauseOnHover={true}
          >
            <Card className="p-6 bg-[var(--background-50)] border border-[var(--background-300)] backdrop-blur-sm shadow-lg flex flex-col justify-between rounded-xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[var(--primary-500)]/10 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--primary-500)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-900)] mb-2">AI-Powered Matching</h3>
                <p className="text-[var(--text-700)] text-sm mb-4">
                  Find the right candidates instantly using smart AI.
                </p>
              </div>
              <button className="inline-flex items-center text-[var(--primary-500)] font-medium hover:text-[var(--primary-300)] transition-colors text-sm">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </Card>
            
            <Card className="p-6 bg-[var(--background-50)] border border-[var(--background-300)] backdrop-blur-sm shadow-lg flex flex-col justify-between rounded-xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[var(--accent-500)]/10 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[var(--accent-500)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-900)] mb-2">Automated Scheduling</h3>
                <p className="text-[var(--text-700)] text-sm mb-4">
                  Book interviews without any back-and-forth emails.
                </p>
              </div>
              <button className="inline-flex items-center text-[var(--accent-500)] font-medium hover:text-[var(--accent-500)]/80 transition-colors text-sm">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </Card>
            
            <Card className="p-6 bg-[var(--background-50)] border border-[var(--background-300)] backdrop-blur-sm shadow-lg flex flex-col justify-between rounded-xl">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#8B5CF6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-900)] mb-2">Real-Time Analytics</h3>
                <p className="text-[var(--text-700)] text-sm mb-4">
                  Track hiring progress and team activity easily.
                </p>
              </div>
              <button className="inline-flex items-center text-[#8B5CF6] font-medium hover:text-[#8B5CF6]/80 transition-colors text-sm">
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </Card>
          </CardSwap>
        </div>
      </div>
    </section>
  )
}