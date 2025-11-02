"use client"

import { Github, Linkedin, ExternalLink, Twitter, Youtube } from "lucide-react"
import type { Language } from "@/app/page"

interface FooterProps {
  language: Language
}

export default function Footer({ language }: FooterProps) {
  const translations = {
    es: {
      aboutTitle: "Sobre ZWJ",
      aboutDesc:
        "Los emojis ZWJ (Zero-Width Joiner) son una forma fascinante de combinar múltiples emojis para crear nuevas expresiones visuales. Explora este increíble mundo de combinaciones.",
      resourcesTitle: "Recursos",
      followTitle: "Síguenos",
      copyright: "© 2025 ZWJ Emojis Guide. Todos los derechos reservados.",
      madeBy: "Hecho por",
    },
    en: {
      aboutTitle: "About ZWJ",
      aboutDesc:
        "ZWJ (Zero-Width Joiner) emojis are a fascinating way to combine multiple emojis to create new visual expressions. Explore this incredible world of combinations.",
      resourcesTitle: "Resources",
      followTitle: "Follow",
      copyright: "© 2025 ZWJ Emojis Guide. All rights reserved.",
      madeBy: "Made by",
    },
  }

  const t = translations[language]

  return (
    <footer className="border-t border-border/30 bg-muted/20 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">{t.aboutTitle}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.aboutDesc}</p>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">{t.resourcesTitle}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://unicode.org/reports/tr51/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 flex items-center gap-2 transition-colors"
                >
                  Unicode Emoji Report
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://emojipedia.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 flex items-center gap-2 transition-colors"
                >
                  Emojipedia
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">{t.followTitle}</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/mdcyt"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 transform hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mdcdev/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/mdc_dev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-500 transition-all duration-300 transform hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@mdcdev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-red-600/10 hover:bg-red-600/20 text-red-600 transition-all duration-300 transform hover:scale-110"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credit */}
        <div className="border-t border-border/30 pt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">{t.copyright}</p>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground">
            <span>{t.madeBy}</span>
            <a
              href="https://mdcdev.me"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
            >
              MDCDEV
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
