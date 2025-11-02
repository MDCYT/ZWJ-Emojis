"use client"

import { Code2, Zap, Eye } from "lucide-react"
import type { Language } from "@/app/page"

interface ExplanationSectionProps {
  language: Language
}

export default function ExplanationSection({ language }: ExplanationSectionProps) {
  const translations = {
    es: {
      title: "Entendiendo ZWJ Emojis",
      whatIsTitle: "¿Qué es ZWJ?",
      whatIsDesc:
        "Zero-Width Joiner es un carácter invisible (U+200D) que se usa para combinar múltiples emojis en uno solo.",
      howTitle: "Cómo Funciona",
      howDesc:
        "Los emojis se unen con el carácter ZWJ invisible, creando nuevas combinaciones que los dispositivos interpretan como un único emoji.",
      compatTitle: "Compatibilidad",
      compatDesc:
        "No todos los dispositivos soportan todos los ZWJ. Los modernos como iOS, Android y Windows los muestran correctamente.",
    },
    en: {
      title: "Understanding ZWJ Emojis",
      whatIsTitle: "What is ZWJ?",
      whatIsDesc:
        "Zero-Width Joiner is an invisible character (U+200D) used to combine multiple emojis into a single one.",
      howTitle: "How It Works",
      howDesc:
        "Emojis are joined with the invisible ZWJ character, creating new combinations that devices interpret as a single emoji.",
      compatTitle: "Compatibility",
      compatDesc:
        "Not all devices support all ZWJ emojis. Modern ones like iOS, Android, and Windows display them correctly.",
    },
  }

  const t = translations[language]

  const explanations = [
    {
      icon: Code2,
      title: t.whatIsTitle,
      description: t.whatIsDesc,
    },
    {
      icon: Zap,
      title: t.howTitle,
      description: t.howDesc,
    },
    {
      icon: Eye,
      title: t.compatTitle,
      description: t.compatDesc,
    },
  ]

  return (
    <section id="explanation" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">{t.title}</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {explanations.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="p-8 rounded-2xl bg-background border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
              >
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
