"use client"

import { LanguageProvider } from "@/components/language-context"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/product-showcase"
import { BenefitsSection } from "@/components/benefits-section"
import { SizeGuide } from "@/components/size-guide"
import { ReviewsSection } from "@/components/reviews-section"
import { FooterOrderForm } from "@/components/footer-order-form"
import { FloatingButtons } from "@/components/floating-buttons"
import { Footer } from "@/components/footer"
import { TrackingScripts } from "@/components/tracking-scripts"

function PageContent() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <ProductShowcase />
      <BenefitsSection />
      <SizeGuide />
      <ReviewsSection />
      <FooterOrderForm />
      <Footer />
      <FloatingButtons />
      <TrackingScripts />
    </main>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  )
}
