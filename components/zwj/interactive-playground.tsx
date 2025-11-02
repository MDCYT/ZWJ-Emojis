"use client"

import { useState } from "react"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import type { Language } from "@/app/page"
import { ZWJ_COMBINATIONS, getAllCategories, getCompatibleEmojis, type EmojiCategory, SKIN_TONES, SKIN_TONE_MODIFIERS, applySkinTone } from "@/lib/emoji-combinations"
import {
  removeSkinToneFromSegment,
} from "@/lib/emoji-combinations"

interface PlaygroundProps {
  language: Language
}

export default function InteractivePlayground({ language }: PlaygroundProps) {
  const [selectedEmojis, setSelectedEmojis] = useState<string[]>([])
  const [result, setResult] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<EmojiCategory>("all")
  const [selectedSkinTone, setSelectedSkinTone] = useState<string>("")

  // Cuando el usuario cambia el skin tone, actualizamos los emojis ya seleccionados
  useEffect(() => {
    if (!selectedEmojis || selectedEmojis.length === 0) return

    const ZWJ = "\u200D"
    const updated = selectedEmojis.map((e) => {
      if (!selectedSkinTone) {
        // quitar cualquier skin tone de cada segmento
        return e.split(ZWJ).map((seg) => removeSkinToneFromSegment(seg)).join(ZWJ)
      }
      return applySkinTone(e, selectedSkinTone)
    })

    setSelectedEmojis(updated)
    updateResult(updated)
  }, [selectedSkinTone])

  const translations = {
    es: {
      title: "Crea tu Propio ZWJ Emoji",
      subtitle: "Selecciona emojis compatibles para crear combinaciones",
      result: "Resultado",
      unicode: "Código Unicode",
      copy: "Copiar",
      reset: "Resetear",
      selected: "Emojis Seleccionados",
      selectFirst: "Selecciona el primer emoji",
      compatible: "Emojis compatibles con",
      chooseFirst: "Elige el primer emoji",
      addMore: "Haz clic para agregar más emojis",
      maxReached: "Máximo 5 emojis alcanzado",
      start: "👉 Haz clic en un emoji para empezar",
      presets: "Ejemplos Predefinidos",
      womanProgrammer: "Mujer Programadora",
      manChef: "Hombre Chef",
      family: "Familia",
      transFlag: "Bandera Trans",
      categories: "Categorías",
      all: "Todas",
      banderas: "Banderas",
      familias: "Familias",
      profesiones: "Profesiones",
      deportes: "Deportes",
      cabello: "Cabello",
      pareja: "Parejas",
      animales: "Animales",
      fantasia: "Fantasía",
      accesibilidad: "Accesibilidad",
      skinTone: "Tono de piel",
    },
    en: {
      title: "Create Your Own ZWJ Emoji",
      subtitle: "Select compatible emojis to create combinations",
      result: "Result",
      unicode: "Unicode Code",
      copy: "Copy",
      reset: "Reset",
      selected: "Selected Emojis",
      selectFirst: "Select the first emoji",
      compatible: "Compatible emojis with",
      chooseFirst: "Choose the first emoji",
      addMore: "Click to add more emojis",
      maxReached: "Maximum 5 emojis reached",
      start: "👉 Click an emoji to start",
      presets: "Preset Examples",
      womanProgrammer: "Woman Programmer",
      manChef: "Man Chef",
      family: "Family",
      transFlag: "Trans Flag",
      categories: "Categories",
      all: "All",
      banderas: "Flags",
      familias: "Families",
      profesiones: "Professions",
      deportes: "Sports",
      cabello: "Hair",
      pareja: "Couples",
      animales: "Animals",
      fantasia: "Fantasy",
      accesibilidad: "Accessibility",
      skinTone: "Skin tone",
    },
  }

  const t = translations[language]
  const allCategories: EmojiCategory[] = ["all", ...getAllCategories()]

  const filteredCombinations = ZWJ_COMBINATIONS.filter(
    (combo) => selectedCategory === "all" || combo.category === selectedCategory,
  )

  const allBaseEmojis = Array.from(new Set(filteredCombinations.flatMap((c) => [c.components[0]]))).sort()

  const sortEmojiCombination = (emojis: string[]): string[] => {
    if (emojis.length <= 1) return emojis

    for (const combo of filteredCombinations) {
      const sortedCombo = [...combo.components].sort()
      const sortedEmojis = [...emojis].sort()
      if (JSON.stringify(sortedCombo) === JSON.stringify(sortedEmojis)) {
        return combo.components
      }
    }
    return emojis
  }

  const getCompatible = (): Set<string> => {
    if (selectedEmojis.length === 0) return new Set(allBaseEmojis)

    const lastEmoji = selectedEmojis[selectedEmojis.length - 1]
    const compatible = getCompatibleEmojis(lastEmoji, selectedCategory)
    return new Set(compatible)
  }

  const compatibleEmojis = getCompatible()
  const hasCompatible = compatibleEmojis.size > 0

  const addEmoji = (emoji: string) => {
    if (selectedEmojis.length < 5) {
      const withTone = selectedSkinTone ? applySkinTone(emoji, selectedSkinTone) : emoji
      const newEmojis = [...selectedEmojis, withTone]
      const sortedEmojis = sortEmojiCombination(newEmojis)
      setSelectedEmojis(sortedEmojis)
      updateResult(sortedEmojis)
    }
  }

  const getCodePoints = (s: string) => {
    const cps: string[] = []
    for (let i = 0; i < s.length; ) {
      const cp = s.codePointAt(i) || 0
      cps.push('U+' + cp.toString(16).toUpperCase().padStart(4, '0'))
      i += cp > 0xffff ? 2 : 1
    }
    return cps
  }

  const { toast } = useToast()

  const removeEmoji = (index: number) => {
    const newEmojis = selectedEmojis.filter((_, i) => i !== index)
    setSelectedEmojis(newEmojis)
    updateResult(newEmojis)
  }

  const updateResult = (emojis: string[]) => {
    const combined = emojis.join("\u200D")
    setResult(combined)
  }

  const setFirstEmoji = (emoji: string) => {
    const withTone = selectedSkinTone ? applySkinTone(emoji, selectedSkinTone) : emoji
    setSelectedEmojis([withTone])
    setResult(withTone)
  }

  return (
    <section id="playground" className="py-24 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-foreground">{t.title}</h2>
        <p className="text-center text-muted-foreground mb-12">{t.subtitle}</p>

        <div className="space-y-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  setSelectedEmojis([])
                  setResult("")
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {t[category as keyof typeof t] || category}
              </button>
            ))}
          </div>

          <div className="p-8 rounded-2xl bg-linear-to-br from-primary/10 via-accent/10 to-primary/5 border border-primary/30 text-center space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">{t.result}</p>
              <div className="text-9xl animate-bounce" style={{ animationDuration: "1.5s" }}>
                {result || "✨"}
              </div>
            </div>

            <div className="pt-4 border-t border-border/30 space-y-2">
              <p className="text-xs text-muted-foreground">{t.unicode}:</p>
              <code className="block p-3 bg-background rounded-lg text-xs font-mono text-muted-foreground break-all">
                {(() => {
                  const combined = result || ''
                  const cps = getCodePoints(combined)
                  return cps.join(' ')
                })()}
              </code>
            </div>

            <div className="flex gap-2 justify-center flex-wrap">
              <Button
                  onClick={() => {
                    try {
                      const combined = result || ''
                      const cps = getCodePoints(combined).join(' ')
                      navigator.clipboard.writeText(`${combined}\n${cps}`)
                      toast({ title: 'Copied', description: 'Result and codepoints copied to clipboard' })
                    } catch (e) {
                      toast({ title: 'Copy failed' })
                    }
                  }}
                className="hover:bg-primary/90"
              >
                {t.copy}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedEmojis([])
                  setResult("")
                }}
                className="hover:bg-muted/50"
              >
                {t.reset}
              </Button>
            </div>
          </div>

          {selectedEmojis.length === 0 || hasCompatible ? (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-sm font-medium text-muted-foreground">{t.skinTone}</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setSelectedSkinTone("")}
                    className={`px-2 py-1 rounded-md text-xs ${selectedSkinTone === "" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    title="Default"
                  >
                    ✋
                  </button>
                  {SKIN_TONE_MODIFIERS.map((mod) => (
                    <button
                      key={mod}
                      onClick={() => setSelectedSkinTone(mod)}
                      className={`px-2 py-1 rounded-md text-xs ${selectedSkinTone === mod ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                      title={SKIN_TONES[mod as keyof typeof SKIN_TONES]}
                    >
                      {applySkinTone("✋", mod)}
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // reaplicar manualmente (por si el usuario lo prefiere)
                    const ZWJ = "\u200D"
                    const updated = selectedEmojis.map((e) => (selectedSkinTone ? applySkinTone(e, selectedSkinTone) : e.split(ZWJ).map((s) => removeSkinToneFromSegment(s)).join(ZWJ)))
                    setSelectedEmojis(updated)
                    updateResult(updated)
                    toast({ title: 'Tone applied', description: 'Applied current skin tone to selected emojis' })
                  }}
                  className="ml-2"
                >
                  Apply tone
                </Button>
              </div>
              <label className="block text-sm font-semibold text-foreground">
                {selectedEmojis.length === 0
                  ? `${t.chooseFirst}`
                  : `${t.compatible} ${selectedEmojis[0]} (${selectedEmojis.length}/5)`}
              </label>
              <div className="p-6 rounded-xl border border-border/50 bg-background">
                <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 lg:grid-cols-11 gap-3">
                  {(selectedEmojis.length === 0 ? allBaseEmojis : Array.from(compatibleEmojis)).map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        if (selectedEmojis.length === 0) {
                          setFirstEmoji(emoji)
                        } else if (!selectedEmojis.includes(emoji) && selectedEmojis.length < 5) {
                          addEmoji(emoji)
                        }
                      }}
                      disabled={selectedEmojis.length > 0 && !compatibleEmojis.has(emoji)}
                      className={`p-3 text-4xl rounded-lg transition-all duration-200 hover:scale-110 ${
                        selectedEmojis.includes(emoji)
                          ? "bg-primary/30 ring-2 ring-primary scale-110"
                          : (compatibleEmojis.has(emoji) || selectedEmojis.length === 0)
                            ? "hover:bg-accent/20 cursor-pointer"
                            : "opacity-30 cursor-not-allowed"
                      }`}
                      title={emoji}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {selectedEmojis.length === 0
                  ? t.start
                  : selectedEmojis.length >= 5
                    ? `⚠️ ${t.maxReached}`
                    : `👉 ${t.addMore}`}
              </p>
            </div>
          ) : null}

          {selectedEmojis.length > 0 && (
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                {t.selected} ({selectedEmojis.length}/5)
              </label>
              <div className="p-4 rounded-xl border border-border/50 bg-background/50 flex flex-wrap gap-2">
                {selectedEmojis.map((emoji, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 border border-primary/50 hover:bg-primary/30 transition-colors"
                  >
                    <span className="text-3xl">{emoji}</span>
                    <button
                      onClick={() => removeEmoji(index)}
                      className="p-1 hover:bg-primary/30 rounded transition-colors"
                      aria-label="Remove emoji"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-foreground">{t.presets}</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {[
                { label: t.womanProgrammer, emojis: ["👩", "💻"] },
                { label: t.manChef, emojis: ["👨", "🍳"] },
                { label: t.family, emojis: ["👨", "👩", "👧", "👦"] },
                { label: t.transFlag, emojis: ["🏳️", "⚧️"] },
              ].map((example, i) => (
                <button
                  key={i}
                  onClick={() => {
                    // Aplicar tono a cada componente del ejemplo
                    const toned = example.emojis.map((em) => (selectedSkinTone ? applySkinTone(em, selectedSkinTone) : em))
                    const sorted = sortEmojiCombination(toned)
                    setSelectedEmojis(sorted)
                    updateResult(sorted)

                    // Copiar dos versiones al portapapeles: secuencia separada y secuencia combinada
                    const separated = sorted.map((e, idx) => `${e}${idx < sorted.length - 1 ? "\\u200D" : ""}`).join("")
                    const combined = sorted.join("\u200D")
                    try {
                      const cps = getCodePoints(combined).join(' ')
                      navigator.clipboard.writeText(`${combined}\n${cps}`)
                      toast({ title: 'Copied', description: 'Preset copied to clipboard' })
                    } catch (e) {
                      toast({ title: 'Copy failed' })
                    }
                  }}
                  className="p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-all duration-200 hover:scale-105 text-center space-y-1"
                >
                  <div className="text-4xl">{example.emojis.join("\u200D")}</div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{example.label}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
