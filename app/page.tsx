"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/zwj/header"
import HeroSection from "@/components/zwj/hero-section"
import ExplanationSection from "@/components/zwj/explanation-section"
import ExamplesSection from "@/components/zwj/examples-section"
import InteractivePlayground from "@/components/zwj/interactive-playground"
import CodeSection from "@/components/zwj/code-section"
import Footer from "@/components/zwj/footer"

export type Language = "es" | "en"

export default function Page() {
  const [isDark, setIsDark] = useState(false)
  const [language, setLanguage] = useState<Language>("es")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check system preference for theme
    const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(darkMode)

    if (darkMode) {
      document.documentElement.classList.add("dark")
    }

    // Check system language preference
    const browserLang = navigator.language.split("-")[0]
    if (browserLang === "es") {
      setLanguage("es")
    } else {
      setLanguage("en")
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (isDark) {
      document.documentElement.classList.remove("dark")
    } else {
      document.documentElement.classList.add("dark")
    }
  }

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es")
  }

  if (!mounted) return null

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? "dark" : ""}`}>
      <div className="fixed top-0 right-0 z-50 p-4 flex gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleLanguage}
          className="rounded-full border-primary/20 hover:border-primary/40 transition-all duration-300 bg-transparent"
          aria-label="Toggle language"
          title={language === "es" ? "Switch to English" : "Cambiar a Español"}
        >
          <Globe className="w-5 h-5" />
          <span className="sr-only">{language === "es" ? "English" : "Español"}</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="rounded-full border-primary/20 hover:border-primary/40 transition-all duration-300 bg-transparent"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
      </div>

      <Header language={language} />
      <HeroSection language={language} />
      <ExplanationSection language={language} />
      <ExamplesSection language={language} />
      <InteractivePlayground language={language} />
      <CodeSection language={language} />
      <Footer language={language} />
    </div>
  )
}
