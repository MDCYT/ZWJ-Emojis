"use client"

import { useEffect, useState } from "react"
import type { Language } from "@/app/page"

interface HeaderProps {
  language: Language
}

export default function Header({ language }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const translations = {
    es: {
      title: "ZWJ Emojis",
      explanation: "Explicación",
      examples: "Ejemplos",
      interactive: "Interactivo",
    },
    en: {
      title: "ZWJ Emojis",
      explanation: "Explanation",
      examples: "Examples",
      interactive: "Interactive",
    },
  }

  const t = translations[language]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl animate-bounce" style={{ animationDuration: "2s" }}>
            😊
          </span>
          <h1 className="text-xl font-bold text-foreground">{t.title}</h1>
        </div>

        <nav className="hidden md:flex gap-8">
          <a href="#explanation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t.explanation}
          </a>
          <a href="#examples" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t.examples}
          </a>
          <a href="#playground" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            {t.interactive}
          </a>
        </nav>
      </div>
    </header>
  )
}
