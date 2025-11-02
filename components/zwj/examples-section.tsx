"use client"

import { useState } from "react"
import type { Language } from "@/app/page"

interface ExamplesSectionProps {
  language: Language
}

export default function ExamplesSection({ language }: ExamplesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const translations = {
    es: {
      title: "Ejemplos de ZWJ Emojis",
      subtitle: "Haz hover sobre los emojis para ver cómo se construyen",
    },
    en: {
      title: "ZWJ Emoji Examples",
      subtitle: "Hover over emojis to see how they are built",
    },
  }

  const examples = [
    {
      emoji: "👨‍👩‍👧‍👦",
      nameEs: "Familia",
      nameEn: "Family",
      components: ["👨", "ZWJ", "👩", "ZWJ", "👧", "ZWJ", "👦"],
      code: "👨\\u200D👩\\u200D👧\\u200D👦",
      descriptionEs: "Combinación de 4 emojis con ZWJ",
      descriptionEn: "Combination of 4 emojis with ZWJ",
    },
    {
      emoji: "👩‍💻",
      nameEs: "Mujer Programadora",
      nameEn: "Woman Technologist",
      components: ["👩", "ZWJ", "💻"],
      code: "👩\\u200D💻",
      descriptionEs: "Profesional femenina en tecnología",
      descriptionEn: "Female professional in technology",
    },
    {
      emoji: "🏳️‍🌈",
      nameEs: "Bandera Arcoíris",
      nameEn: "Rainbow Flag",
      components: ["🏳️", "ZWJ", "🌈"],
      code: "🏳️\\u200D🌈",
      descriptionEs: "Combinación de bandera blanca y arcoíris",
      descriptionEn: "Combination of white flag and rainbow",
    },
    {
      emoji: "🧑‍🤝‍🧑",
      nameEs: "Personas de Manos Unidas",
      nameEn: "People Holding Hands",
      components: ["🧑", "ZWJ", "🤝", "ZWJ", "🧑"],
      code: "🧑\\u200D🤝\\u200D🧑",
      descriptionEs: "Dos personas con manos unidas",
      descriptionEn: "Two people holding hands",
    },
    {
      emoji: "👨‍🍳",
      nameEs: "Chef Varón",
      nameEn: "Man Cook",
      components: ["👨", "ZWJ", "🍳"],
      code: "👨\\u200D🍳",
      descriptionEs: "Profesional culinario masculino",
      descriptionEn: "Male culinary professional",
    },
    {
      emoji: "🐕‍🦺",
      nameEs: "Perro Servicio",
      nameEn: "Service Dog",
      components: ["🐕", "ZWJ", "🦺"],
      code: "🐕\\u200D🦺",
      descriptionEs: "Perro de servicio o asistencia",
      descriptionEn: "Service or assistance dog",
    },
  ]

  const t = translations[language]

  return (
    <section id="examples" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-foreground">{t.title}</h2>
        <p className="text-center text-muted-foreground mb-12">{t.subtitle}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-background to-muted/50 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl cursor-pointer overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-x-full" />

              <div className="relative z-10">
                <div className="text-7xl mb-4 text-center group-hover:scale-125 transition-transform duration-300">
                  {example.emoji}
                </div>

                <h3 className="font-bold text-lg text-foreground mb-1">
                  {language === "es" ? example.nameEs : example.nameEn}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {language === "es" ? example.nameEn : example.nameEs}
                </p>

                {hoveredIndex === index && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex flex-wrap gap-2 justify-center">
                      {example.components.map((comp, i) => (
                        <span
                          key={i}
                          className={`px-2 py-1 rounded text-xs font-mono ${
                            comp === "ZWJ" ? "bg-accent/20 text-accent-foreground" : "bg-primary/20 text-primary"
                          }`}
                        >
                          {comp}
                        </span>
                      ))}
                    </div>

                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-xs font-mono text-muted-foreground break-all">{example.code}</p>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {language === "es" ? example.descriptionEs : example.descriptionEn}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </section>
  )
}
