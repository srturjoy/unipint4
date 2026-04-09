"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-context"
import { ShieldCheck, Truck, RefreshCw, Sparkles, ShoppingBag } from "lucide-react"
import { OrderModal } from "./order-modal"

const trustBadges = [
  { icon: ShieldCheck, en: "Export Quality", bn: "রপ্তানি মান" },
  { icon: Truck, en: "Free Delivery", bn: "ফ্রি ডেলিভারি" },
  { icon: RefreshCw, en: "Easy Exchange", bn: "সহজ বিনিময়" },
  { icon: Sparkles, en: "Premium Stretch", bn: "প্রিমিয়াম স্ট্রেচ" },
]

const heroImages = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
  "/images/hero-4.jpg",
]

// Typewriter phrases
const typewriterPhrases = {
  en: [
    "Premium Stretch Denim",
    "Super Comfortable Fit",
    "Export Quality Jeans",
    "Stylish Modern Look",
  ],
  bn: [
    "প্রিমিয়াম স্ট্রেচ ডেনিম",
    "সুপার আরামদায়ক ফিট",
    "রপ্তানি মানের জিন্স",
    "স্টাইলিশ আধুনিক লুক",
  ],
}

export function HeroSection() {
  const { t, language } = useLanguage()
  const [currentImage, setCurrentImage] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Auto-scroll carousel every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Typewriter effect
  const phrases = language === "bn" ? typewriterPhrases.bn : typewriterPhrases.en

  const handleTypewriter = useCallback(() => {
    const currentPhrase = phrases[phraseIndex]
    
    if (!isDeleting) {
      // Typing
      if (displayText.length < currentPhrase.length) {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1))
        setTypingSpeed(80)
      } else {
        // Pause at end of phrase
        setTimeout(() => setIsDeleting(true), 1500)
        setTypingSpeed(1500)
      }
    } else {
      // Deleting
      if (displayText.length > 0) {
        setDisplayText(displayText.slice(0, -1))
        setTypingSpeed(40)
      } else {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
        setTypingSpeed(300)
      }
    }
  }, [displayText, isDeleting, phraseIndex, phrases])

  useEffect(() => {
    const timer = setTimeout(handleTypewriter, typingSpeed)
    return () => clearTimeout(timer)
  }, [handleTypewriter, typingSpeed])

  // Reset typewriter when language changes
  useEffect(() => {
    setDisplayText("")
    setPhraseIndex(0)
    setIsDeleting(false)
  }, [language])

  const openOrderModal = () => {
    setIsModalOpen(true)
  }

  return (
    <section className="relative pt-14 md:pt-16 overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating shapes */}
        <div className="absolute top-20 left-[10%] w-32 h-32 md:w-64 md:h-64 rounded-full bg-gold/5 blur-3xl animate-float-slow" />
        <div className="absolute top-40 right-[15%] w-24 h-24 md:w-48 md:h-48 rounded-full bg-denim/5 blur-2xl animate-float-slow-reverse" />
        <div className="absolute bottom-20 left-[20%] w-20 h-20 md:w-40 md:h-40 rounded-full bg-gold/3 blur-2xl animate-float-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-40 right-[25%] w-28 h-28 md:w-56 md:h-56 rounded-full bg-denim/3 blur-3xl animate-float-slow-reverse" style={{ animationDelay: "1s" }} />
        
        {/* Subtle horizontal scrolling text */}
        <div className="absolute bottom-10 left-0 right-0 opacity-[0.03] text-6xl md:text-9xl font-bold whitespace-nowrap animate-float-horizontal">
          UNIQUE POINT • PREMIUM DENIM • UNIQUE POINT • PREMIUM DENIM •
        </div>
      </div>

      {/* Mobile: Super Compact Hero */}
      <div className="md:hidden relative z-10">
        {/* Compact Image Carousel */}
        <div className="relative h-[180px] w-full overflow-hidden">
          {heroImages.map((src, index) => (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentImage ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={src}
                alt="Premium Denim Jeans"
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          
          {/* Carousel Indicators on image */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`h-1 rounded-full transition-all ${
                  index === currentImage ? "w-4 bg-gold" : "w-1 bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Compact Content */}
        <div className="px-3 py-3 -mt-10 relative z-10">
          <Badge variant="secondary" className="mb-1.5 bg-gold/20 text-gold border-gold/30 text-[9px] px-1.5 py-0">
            {t("Premium Collection 2026", "প্রিমিয়াম কালেকশন ২০২৬")}
          </Badge>

          {/* Typewriter headline - Mobile */}
          <h1 className="font-serif text-base font-bold leading-tight mb-1 h-6">
            <span>{displayText}</span>
            <span className="animate-blink text-gold">|</span>
          </h1>

          <p className="text-[10px] text-muted-foreground mb-2">
            {t("Comfortable | Stylish | Long Lasting", "আরামদায়ক | স্টাইলিশ | দীর্ঘস্থায়ী")}
          </p>

          {/* Trust badges - compact horizontal scroll */}
          <div className="flex gap-1 mb-3 overflow-x-auto scrollbar-hide pb-1">
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center gap-0.5 px-1.5 py-0.5 bg-card/80 backdrop-blur-sm rounded-full border border-border flex-shrink-0"
              >
                <badge.icon className="h-2.5 w-2.5 text-gold" />
                <span className="text-[8px] font-medium whitespace-nowrap">{t(badge.en, badge.bn)}</span>
              </div>
            ))}
          </div>

          <Button
            size="sm"
            onClick={openOrderModal}
            className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold text-xs py-4 rounded-full shadow-lg shadow-gold/20 btn-pulse"
          >
            <ShoppingBag className="h-3.5 w-3.5 mr-1.5" />
            {t("Order Now", "এখনই অর্ডার করুন")}
          </Button>
        </div>

        {/* Order Modal for Mobile */}
        <OrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialProductId="deep-blue"
          initialSize="32"
          initialQuantity={1}
        />
      </div>

      {/* Desktop: Full Hero */}
      <div className="hidden md:block relative min-h-[85vh]">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((src, index) => (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === currentImage ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={src}
                alt="Premium Denim Jeans"
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 dark:from-background dark:via-background/95 dark:to-background/60" />
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentImage ? "w-8 bg-gold" : "w-2 bg-foreground/30"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10 flex items-center min-h-[85vh]">
          <div className="max-w-2xl">
            <div className="animate-fade-in-up">
              <Badge variant="secondary" className="mb-6 bg-gold/20 text-gold border-gold/30">
                {t("Premium Collection 2026", "প্রিমিয়াম কালেকশন ২০২৬")}
              </Badge>
            </div>

            {/* Typewriter headline - Desktop */}
            <h1
              className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-4 h-[1.2em] animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <span>{displayText}</span>
              <span className="animate-blink text-gold">|</span>
            </h1>

            <p
              className="text-xl text-muted-foreground mb-8 animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
            >
              {t("Comfortable | Stylish | Long Lasting", "আরামদায়ক | স্টাইলিশ | দীর্ঘস্থায়ী")}
            </p>

            <div
              className="flex flex-wrap gap-3 mb-10 animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border transition-transform hover:scale-105"
                >
                  <badge.icon className="h-4 w-4 text-gold" />
                  <span className="text-sm font-medium">{t(badge.en, badge.bn)}</span>
                </div>
              ))}
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <Button
                size="lg"
                onClick={openOrderModal}
                className="bg-gold hover:bg-gold/90 text-navy font-semibold text-lg px-8 py-6 rounded-full shadow-lg shadow-gold/20 transition-all hover:scale-105 hover:shadow-xl hover:shadow-gold/30 btn-pulse"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                {t("Order Now", "এখনই অর্ডার করুন")}
              </Button>
            </div>
          </div>
        </div>

        {/* Order Modal for Desktop */}
        <OrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialProductId="deep-blue"
          initialSize="32"
          initialQuantity={1}
        />
      </div>
    </section>
  )
}
