"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Sun } from "lucide-react"

export function ThemeSwitch() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-10 h-10 flex items-center justify-center">
        <div className="w-6 h-6 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
    )
  }

  // Since we only support light theme, the switch will always show the sun icon
  return (
    <button
      className="p-2 rounded-full bg-[var(--background-50)]/80 backdrop-blur-md border border-[var(--background-300)] text-[var(--text-900)] hover:bg-[var(--primary-500)]/10 transition-all duration-300 hover:scale-110 flex items-center justify-center"
      aria-label="Light theme"
      disabled
    >
      <Sun size={20} className="text-[var(--text-900)]" />
    </button>
  )
}