"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react"

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme()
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

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-[var(--background)]/80 backdrop-blur-md border border-[var(--border)] text-[var(--text)] hover:bg-[var(--primary)]/10 transition-all duration-300 hover:scale-110 flex items-center justify-center"
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
    >
      {theme === "light" ? (
        <Moon size={20} className="text-[var(--text)]" />
      ) : (
        <Sun size={20} className="text-[var(--text)]" />
      )}
    </button>
  )
}