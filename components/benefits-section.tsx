"use client"

import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { Shirt, Wind, Ruler, Scissors, Clock, Star, ShoppingBag } from "lucide-react"

const benefits = [
  {
    icon: Shirt,
    title: { en: "Premium Cotton Stretch", bn: "প্রিমিয়াম কটন স্ট্রেচ" },
    description: {
      en: "High-quality cotton blend for ultimate stretch & comfort",
      bn: "চূড়ান্ত স্ট্রেচ ও আরামের জন্য উচ্চ-মানের কটন",
    },
  },
  {
    icon: Wind,
    title: { en: "Breathable Material", bn: "শ্বাসযোগ্য উপাদান" },
    description: {
      en: "Stay cool and comfortable all day long",
      bn: "সারাদিন ঠান্ডা এবং আরামদায়ক থাকুন",
    },
  },
  {
    icon: Ruler,
    title: { en: "Perfect Slim Fit", bn: "পারফেক্ট স্লিম ফিট" },
    description: {
      en: "Modern design that flatters every body type",
      bn: "প্রতিটি শরীরের ধরণে মানানসই ডিজাইন",
    },
  },
  {
    icon: Scissors,
    title: { en: "Durable Stitching", bn: "টেকসই সেলাই" },
    description: {
      en: "Reinforced stitching for long-lasting durability",
      bn: "দীর্ঘস্থায়ী টেকসইতার জন্য রিইনফোর্সড সেলাই",
    },
  },
  {
    icon: Clock,
    title: { en: "All Day Comfort", bn: "সারাদিনের আরাম" },
    description: {
      en: "Maximum comfort from morning to night",
      bn: "সকাল থেকে রাত পর্যন্ত সর্বোচ্চ আরাম",
    },
  },
  {
    icon: Star,
    title: { en: "Stylish Look", bn: "স্টাইলিশ লুক" },
    description: {
      en: "Contemporary design keeps you looking sharp",
      bn: "সমসাময়িক ডিজাইন আপনাকে স্মার্ট দেখায়",
    },
  },
]

export function BenefitsSection() {
  const { language, t } = useLanguage()

  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="benefits" className="py-10 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-12 animate-fade-in">
          <h2 className="font-serif text-xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
            {language === "en" ? "Why Choose Our Denim?" : "কেন আমাদের ডেনিম বেছে নেবেন?"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xs md:text-base">
            {language === "en"
              ? "Experience the perfect blend of style, comfort, and durability."
              : "স্টাইল, আরাম এবং টেকসইতার নিখুঁত মিশ্রণ অনুভব করুন।"}
          </p>
        </div>

        {/* Mobile: Horizontal scroll */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-3" style={{ width: "max-content" }}>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="w-[140px] flex-shrink-0 p-3 bg-card rounded-xl border border-border animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-2">
                  <benefit.icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-semibold text-xs mb-1">
                  {language === "en" ? benefit.title.en : benefit.title.bn}
                </h3>
                <p className="text-muted-foreground text-[10px] leading-relaxed">
                  {language === "en" ? benefit.description.en : benefit.description.bn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-5 md:p-6 bg-card rounded-xl border border-border transition-all duration-300 hover:shadow-lg hover:shadow-denim/10 hover:border-gold/30 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                <benefit.icon className="h-6 w-6 md:h-7 md:w-7 text-gold" />
              </div>
              <h3 className="font-semibold text-base md:text-lg mb-2">
                {language === "en" ? benefit.title.en : benefit.title.bn}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {language === "en" ? benefit.description.en : benefit.description.bn}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-8 md:mt-12 animate-fade-in">
          <Button
            size="lg"
            onClick={scrollToOrder}
            className="bg-gold hover:bg-gold/90 text-navy font-semibold text-sm md:text-lg px-6 md:px-8 py-5 md:py-6 rounded-full shadow-lg shadow-gold/20 transition-all hover:scale-105"
          >
            <ShoppingBag className="h-4 w-4 md:h-5 md:w-5 mr-2" />
            {t("Order Now", "এখনই অর্ডার করুন")}
          </Button>
        </div>
      </div>
    </section>
  )
}
