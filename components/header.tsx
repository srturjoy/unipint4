"use client"

import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun, Globe, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-context"

export function Header() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#products", en: "Products", bn: "পণ্য" },
    { href: "#benefits", en: "Features", bn: "বৈশিষ্ট্য" },
    { href: "#size-guide", en: "Size Guide", bn: "সাইজ গাইড" },
    { href: "#reviews", en: "Reviews", bn: "রিভিউ" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-slide-down ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <a href="#" className="flex items-center gap-2 transition-transform hover:scale-[1.02]">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold flex items-center justify-center">
                <span className="font-serif font-bold text-navy text-sm md:text-lg">UP</span>
              </div>
              <span className="font-serif font-bold text-base md:text-xl hidden sm:inline bg-gradient-to-r from-gold to-gold/80 bg-clip-text text-transparent">
                UNIQUE POINT
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {t(link.en, link.bn)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              className="text-muted-foreground hover:text-foreground hover:bg-gold/10 rounded-full px-2 md:px-3 h-8 md:h-9 transition-transform hover:scale-105"
            >
              <Globe className="h-4 w-4 mr-1" />
              <span className="text-xs font-medium">{language === "en" ? "বাং" : "EN"}</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-muted-foreground hover:text-foreground hover:bg-gold/10 rounded-full w-8 h-8 md:w-9 md:h-9 transition-transform hover:scale-105"
            >
              {mounted && (
                theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Order CTA - Desktop */}
            <Button
              size="sm"
              className="hidden sm:flex bg-gold hover:bg-gold/90 text-navy font-semibold text-xs md:text-sm px-3 md:px-4 h-8 md:h-9 rounded-full ml-1 transition-transform hover:scale-105"
              onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}
            >
              {t("Order Now", "অর্ডার")}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-muted-foreground hover:text-foreground w-8 h-8"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border animate-slide-down">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t(link.en, link.bn)}
              </a>
            ))}
            <Button
              className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold mt-2"
              onClick={() => {
                setIsMobileMenuOpen(false)
                document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              {t("Order Now", "এখনই অর্ডার করুন")}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
