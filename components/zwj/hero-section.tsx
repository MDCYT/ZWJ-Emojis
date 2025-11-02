"use client"

import { useEffect, useState } from "react"
import type { Language } from "@/app/page"

interface HeroSectionProps {
  language: Language
}

export default function HeroSection({ language }: HeroSectionProps) {
  const [displayText, setDisplayText] = useState("")
  const fullText = language === "es" ? "ZWJ Emojis" : "ZWJ Emojis"

  useEffect(() => {
    setDisplayText("")
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 80)

    return () => clearInterval(timer)
  }, [fullText])

  const translations = {
    es: {
      description: "Descubre cómo funcionan los emojis Zero-Width Joiner (ZWJ) que crean emojis complejos.",
      learnMore: "Aprende Más",
      explore: "Explorar",
    },
    en: {
      description: "Discover how Zero-Width Joiner (ZWJ) emojis work to create complex emoji combinations.",
      learnMore: "Learn More",
      explore: "Explore",
    },
  }

  const t = translations[language]

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 -z-10" />

      <div className="text-center max-w-4xl mx-auto animate-fadeIn">
        <div className="mb-8 flex justify-center gap-4 flex-wrap">
          <span className="text-6xl md:text-7xl animate-pulse">👨</span>
          <span className="text-6xl md:text-7xl animate-pulse" style={{ animationDelay: "0.1s" }}>
            ‍
          </span>
          <span className="text-6xl md:text-7xl animate-pulse" style={{ animationDelay: "0.2s" }}>
            👩
          </span>
          <span className="text-6xl md:text-7xl animate-pulse" style={{ animationDelay: "0.3s" }}>
            ‍
          </span>
          <span className="text-6xl md:text-7xl animate-pulse" style={{ animationDelay: "0.4s" }}>
            👧
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
          {displayText}
          <span className="animate-blink">|</span>
        </h1>

        <p className="text-lg md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
          {t.description}
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 font-semibold">
            {t.learnMore}
          </button>
          <button className="px-8 py-3 border border-primary text-primary hover:bg-primary/10 rounded-lg transition-all duration-300">
            {t.explore}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 0.7s infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </section>
  )
}
