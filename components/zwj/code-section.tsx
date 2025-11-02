"use client"

import { useState } from "react"
import type { Language } from "@/app/page"

interface CodeSectionProps {
  language: Language
}

export default function CodeSection({ language }: CodeSectionProps) {
  const [activeTab, setActiveTab] = useState("js")

  const translations = {
    es: {
      title: "Código",
      subtitle: "Ejemplos prácticos en diferentes lenguajes de programación",
      copy: "Copiar Código",
    },
    en: {
      title: "Code",
      subtitle: "Practical examples in different programming languages",
      copy: "Copy Code",
    },
  }

  const t = translations[language]

  const codeExamples = {
    js: `// JavaScript - Crear ZWJ Emoji
const emoji1 = '👨';
const emoji2 = '💻';
const zwj = '\\u200D'; // Zero-Width Joiner

// Combinar emojis
const zwjEmoji = emoji1 + zwj + emoji2;
console.log(zwjEmoji); // 👨‍💻

// Ejemplo: Bandera Trans
const transFlag = '🏳️' + zwj + '⚧️';
console.log(transFlag); // 🏳️‍⚧️

// Múltiples ZWJ: Familia completa
const family = '👨' + zwj + '👩' + 
               zwj + '👧' + zwj + '👦';
console.log(family); // 👨‍👩‍👧‍👦`,

    python: `# Python - Crear ZWJ Emoji
emoji1 = '👨'
emoji2 = '💻'
zwj = '\\u200d'  # Zero-Width Joiner

# Combinar emojis
zwj_emoji = emoji1 + zwj + emoji2
print(zwj_emoji)  # 👨‍💻

# Ejemplo: Bandera Trans
trans_flag = '🏳️' + zwj + '⚧️'
print(trans_flag)  # 🏳️‍⚧️

# Múltiples combinaciones
family = '👨' + zwj + '👩' + zwj + '👧' + zwj + '👦'
print(family)  # 👨‍👩‍👧‍👦`,

    php: `<?php
// PHP - Crear ZWJ Emoji

$emoji1 = '👨';
$emoji2 = '💻';
$zwj = "\\u{200D}";  // Zero-Width Joiner

// Combinar emojis
$zwjEmoji = $emoji1 . $zwj . $emoji2;
echo $zwjEmoji;  // 👨‍💻

// Ejemplo: Bandera Trans
$transFlag = '🏳️' . $zwj . '⚧️';
echo $transFlag;  // 🏳️‍⚧️

// Múltiples ZWJ
$family = '👨' . $zwj . '👩' . $zwj . 
          '👧' . $zwj . '👦';
echo $family;  // 👨‍👩‍👧‍👦
?>`,

    rust: `// Rust - Crear ZWJ Emoji
fn main() {
    let emoji1 = "👨";
    let emoji2 = "💻";
    let zwj = "\\u{200D}";  // Zero-Width Joiner
    
    // Combinar emojis
    let zwj_emoji = format!("{}{}{}", emoji1, zwj, emoji2);
    println!("{}", zwj_emoji);  // 👨‍💻
    
    // Ejemplo: Bandera Trans
    let trans_flag = format!("{}{}{}", "🏳️", zwj, "⚧️");
    println!("{}", trans_flag);  // 🏳️‍⚧️
    
    // Múltiples ZWJ
    let family = format!("{}{}{}{}{}{}{}",
        "👨", zwj, "👩", zwj, "👧", zwj, "👦");
    println!("{}", family);  // 👨‍👩‍👧‍👦
}`,

    html: `<!-- HTML - Mostrar ZWJ Emoji -->
<div class="emoji-showcase">
  <!-- Método directo -->
  <p>Familia: 👨‍👩‍👧‍👦</p>
  
  <!-- Bandera Trans -->
  <p>Bandera Trans: 🏳️‍⚧️</p>
  
  <!-- Usando caracteres Unicode -->
  <p>Mujer programadora: 👩‍💻</p>
  
  <!-- Usando entidades HTML -->
  <p>Chef: 👨&#x200D;🍳</p>
</div>`,

    css: `/* CSS - Estilos para emojis ZWJ */
.emoji-showcase {
  font-size: 2rem;
  font-family: 'Apple Color Emoji', 'Segoe UI Emoji';
  line-height: 1.8;
}

.emoji-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
}

.emoji-item {
  font-size: 4rem;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
}

.emoji-item:hover {
  transform: scale(1.25) rotate(8deg);
}`,

    react: `// React - Combinador ZWJ Emoji
'use client'

import { useState } from 'react'

export function EmojiCombiner() {
  const [emojis, setEmojis] = useState(['👨', '💻'])
  const zwj = '\\u200D'
  
  const combined = emojis.join(zwj)
  
  const addEmoji = (emoji) => {
    if (emojis.length < 4) {
      setEmojis([...emojis, emoji])
    }
  }
  
  const removeEmoji = (index) => {
    setEmojis(emojis.filter((_, i) => i !== index))
  }

  return (
    <div>
      <div style={{ fontSize: '3rem' }}>{combined}</div>
      <div className="flex gap-2 flex-wrap">
        {emojis.map((e, i) => (
          <button 
            key={i}
            onClick={() => removeEmoji(i)}
            className="p-2 bg-gray-200 rounded"
          >
            {e} ✕
          </button>
        ))}
      </div>
      <button onClick={() => addEmoji('💻')}>
        Agregar emoji
      </button>
    </div>
  )
}`,
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-foreground">{t.title}</h2>
        <p className="text-center text-muted-foreground mb-12">{t.subtitle}</p>

        <div className="border border-border/50 rounded-2xl overflow-hidden bg-muted/20">
          {/* Tabs */}
          <div className="flex border-b border-border/50 bg-muted/30 overflow-x-auto">
            {Object.entries(codeExamples).map(([key, _]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-3 text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeTab === key
                    ? "text-primary border-b-2 border-primary bg-background/50"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {key.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Code Display */}
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm text-muted-foreground leading-relaxed">
              <code>{codeExamples[activeTab as keyof typeof codeExamples]}</code>
            </pre>
          </div>

          {/* Copy Button */}
          <div className="border-t border-border/50 p-4 flex justify-end bg-muted/20">
            <button
              onClick={() => {
                navigator.clipboard.writeText(codeExamples[activeTab as keyof typeof codeExamples])
              }}
              className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
            >
              {t.copy}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
