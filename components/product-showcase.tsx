"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-context"
import { Minus, Plus, ShoppingBag } from "lucide-react"
import { OrderModal } from "./order-modal"

const products = [
  {
    id: "deep-blue",
    name: { en: "Deep Blue Denim", bn: "ডিপ ব্লু ডেনিম" },
    image: "/images/product-deep-blue.jpg",
    price: 1890,
    feature: { en: "Classic Premium Fit", bn: "ক্লাসিক প্রিমিয়াম ফিট" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Deep Blue",
  },
  {
    id: "light-wash",
    name: { en: "Light Wash Denim", bn: "লাইট ওয়াশ ডেনিম" },
    image: "/images/product-light-wash.jpg",
    price: 1890,
    feature: { en: "Casual Summer Style", bn: "ক্যাজুয়াল সামার স্টাইল" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Light Wash",
  },
  {
    id: "black",
    name: { en: "Black Denim", bn: "ব্ল্যাক ডেনিম" },
    image: "/images/product-black.jpg",
    price: 1990,
    feature: { en: "Sleek Modern Look", bn: "স্লিক মডার্ন লুক" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Black",
  },
  {
    id: "navy-blue",
    name: { en: "Navy Blue Denim", bn: "নেভি ব্লু ডেনিম" },
    image: "/images/product-navy.jpg",
    price: 1890,
    feature: { en: "Versatile Classic", bn: "ভার্সেটাইল ক্লাসিক" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Navy Blue",
  },
  {
    id: "grey",
    name: { en: "Grey Denim", bn: "গ্রে ডেনিম" },
    image: "/images/product-grey.jpg",
    price: 1890,
    feature: { en: "Modern Neutral", bn: "মডার্ন নিউট্রাল" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Grey",
  },
  {
    id: "combo-2",
    name: { en: "Combo Pack (Any 2)", bn: "কম্বো প্যাক (যেকোনো ২টি)" },
    image: "/images/product-combo.jpg",
    price: 3500,
    originalPrice: 3780,
    feature: { en: "Best Value Deal", bn: "সেরা মূল্য অফার" },
    sizes: ["30", "32", "34", "36", "38"],
    color: "Combo",
    isCombo: true,
  },
]

interface ProductCardProps {
  product: (typeof products)[0]
  index: number
  isMobile?: boolean
}

function ProductCard({ product, index, isMobile = false }: ProductCardProps) {
  const { t, language } = useLanguage()
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  const handleOrderNow = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    // Open modal - product data is passed via props
    setIsModalOpen(true)
  }

  // Get product name for display
  const productName = language === "en" ? product.name.en : product.name.bn

  // Mobile compact card
  if (isMobile) {
    return (
      <>
        <Card className="group overflow-hidden bg-card border-border h-full flex flex-col animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}>
          <div className="relative aspect-square overflow-hidden cursor-zoom-in">
            <Image
              src={product.image}
              alt={language === "en" ? product.name.en : product.name.bn}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-150"
            />
            {product.isCombo && (
              <Badge className="absolute top-1 right-1 bg-red-500 text-white text-[8px] px-1 py-0">
                -৳২৮০
              </Badge>
            )}
          </div>

          <CardContent className="p-1.5 flex-1 flex flex-col">
            <h3 className="font-medium text-[10px] leading-tight mb-0.5 line-clamp-1">
              {language === "en" ? product.name.en : product.name.bn}
            </h3>

            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-xs font-bold text-gold">৳{product.price}</span>
              {product.originalPrice && (
                <span className="text-[8px] text-muted-foreground line-through">
                  ৳{product.originalPrice}
                </span>
              )}
            </div>

            <div className="mb-1">
              <div className="flex flex-wrap gap-0.5">
                {product.sizes.slice(0, 4).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-5 h-5 rounded text-[8px] font-medium transition-all ${
                      selectedSize === size
                        ? "bg-gold text-navy"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {sizeError && (
              <p className="text-[8px] text-red-500 font-medium text-center mb-1 animate-pulse">
                {t("Please select a size", "সাইজ নির্বাচন করুন")}
              </p>
            )}

            <Button
              size="sm"
              className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold text-[9px] h-6 mt-auto btn-pulse"
              onClick={handleOrderNow}
            >
              {t("Order", "অর্ডার")}
            </Button>
          </CardContent>
        </Card>

        <OrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialProductId={product.id}
          initialSize={selectedSize}
          initialQuantity={quantity}
        />
      </>
    )
  }

  // Desktop full card
  return (
    <>
      <Card className="group overflow-hidden bg-card border-border transition-all duration-300 hover:shadow-xl hover:shadow-denim/10 h-full flex flex-col animate-fade-in-up"
        style={{ animationDelay: `${index * 100}ms` }}>
        <div className="relative aspect-[3/4] overflow-hidden cursor-zoom-in">
          <Image
            src={product.image}
            alt={language === "en" ? product.name.en : product.name.bn}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-150 origin-center"
          />
          {product.isCombo ? (
            <Badge className="absolute top-3 right-3 bg-red-500 text-white text-xs">
              {t("Save ৳280", "বাঁচান ৳২৮০")}
            </Badge>
          ) : (
            <Badge className="absolute top-3 right-3 bg-gold text-navy text-xs">
              {t("Best Seller", "বেস্ট সেলার")}
            </Badge>
          )}
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          <h3 className="font-serif text-base md:text-lg font-semibold mb-1 line-clamp-1">
            {language === "en" ? product.name.en : product.name.bn}
          </h3>
          <p className="text-muted-foreground text-xs md:text-sm mb-2 line-clamp-1">
            {language === "en" ? product.feature.en : product.feature.bn}
          </p>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl md:text-2xl font-bold text-gold">৳{product.price}</span>
            {product.originalPrice ? (
              <span className="text-xs md:text-sm text-muted-foreground line-through">
                ৳{product.originalPrice}
              </span>
            ) : (
              <span className="text-xs md:text-sm text-muted-foreground line-through">
                ৳{product.price + 500}
              </span>
            )}
          </div>

          <div className="mb-3">
            <p className="text-xs font-medium mb-1.5">{t("Select Size", "সাইজ নির্বাচন করুন")}</p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-9 h-9 rounded-md text-xs font-medium transition-all hover:scale-105 ${
                    selectedSize === size
                      ? "bg-gold text-navy"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <p className="text-xs font-medium">{t("Qty", "সংখ্যা")}</p>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-7 w-7"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-6 text-center text-sm font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                className="h-7 w-7"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="mt-auto">
            {sizeError && (
              <p className="text-xs text-red-500 font-medium text-center mb-2 animate-pulse">
                {t("Please select a size first", "প্রথমে সাইজ নির্বাচন করুন")}
              </p>
            )}
            <Button
              className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold text-sm py-5 btn-pulse"
              onClick={handleOrderNow}
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              {t("Order Now", "এখনই অর্ডার করুন")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <OrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialProductId={product.id}
        initialSize={selectedSize}
        initialQuantity={quantity}
      />
    </>
  )
}

export function ProductShowcase() {
  const { t } = useLanguage()

  return (
    <section id="products" className="py-10 md:py-20 bg-background">
      <div className="container mx-auto px-2 md:px-4">
        <div className="text-center mb-6 md:mb-12 animate-fade-in">
          <h2 className="font-serif text-xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
            {t("Our Premium Collection", "আমাদের প্রিমিয়াম কালেকশন")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xs md:text-base px-4">
            {t(
              "Discover our range of premium stretch denim jeans, crafted for the modern man.",
              "আধুনিক পুরুষদের জন্য তৈরি আমাদের প্রিমিয়াম স্ট্রেচ ডেনিম জিন্স কালেকশন।"
            )}
          </p>
        </div>

        {/* Mobile: Compact 3-column grid */}
        <div className="md:hidden grid grid-cols-3 gap-1.5">
          {products.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index}
              isMobile={true}
            />
          ))}
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { products }
