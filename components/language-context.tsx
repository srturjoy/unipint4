"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

type Language = "en" | "bn"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (en: string, bn: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [isInitialized, setIsInitialized] = useState(false)

  // Detect device language on mount
  useEffect(() => {
    if (typeof window !== "undefined" && !isInitialized) {
      const deviceLang = navigator.language || (navigator as { userLanguage?: string }).userLanguage || "en"
      // Check if device language is Bengali
      if (deviceLang.toLowerCase().startsWith("bn") || deviceLang.toLowerCase().includes("bengali")) {
        setLanguage("bn")
      } else {
        setLanguage("en")
      }
      setIsInitialized(true)
    }
  }, [isInitialized])

  const t = (en: string, bn: string) => (language === "en" ? en : bn)

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
