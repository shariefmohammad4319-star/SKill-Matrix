"use client"

import RotatingText from "./RotatingText"

export function BlackRotatingText() {
  return (
    <div className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3">
      <RotatingText
        texts={["Skill Intelligence", "Automated Hiring", "AI Insights", "Talent Analytics"]}
        mainClassName="text-white text-3xl md:text-4xl font-semibold overflow-hidden py-1 justify-center rounded-full"
        staggerFrom={"last"}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-120%" }}
        staggerDuration={0.025}
        splitLevelClassName="overflow-hidden pb-1"
        transition={{ type: "spring", damping: 30, stiffness: 400 }}
        rotationInterval={2000}
      />
    </div>
  )
}