"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation/navigation"
import Hero from "@/components/home/hero"
import FeaturedProjects from "@/components/home/featured-projects"
import Stats from "@/components/home/stats"
import CTA from "@/components/home/cta"

export default function Home() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check system preference
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation isDark={isDark} onThemeToggle={toggleTheme} />
      <Hero />
      <FeaturedProjects />
      <Stats />
      <CTA />
    </main>
  )
}
