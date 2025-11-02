import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ZWJ Emojis Guide - Descubre cómo funcionan",
  description: "Una guía interactiva sobre emojis Zero-Width Joiner con ejemplos, animaciones y código",
  generator: "v0.app",
  keywords: "ZWJ, emojis, unicode, guía interactiva",
  openGraph: {
    title: "ZWJ Emojis Guide",
    description: "Aprende cómo funcionan los emojis ZWJ con ejemplos interactivos",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`font-sans antialiased transition-colors duration-300`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
