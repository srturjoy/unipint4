"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Truck, CheckCircle, Loader2, AlertCircle, Gift, Minus, Plus, ShoppingBag } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { trackEvent } from "./tracking-scripts"
import { products } from "./product-showcase"

// Extend window interface for tracking pixels
declare global {
  interface Window {
    fbq?: (action: string, event: string, params?: Record<string, unknown>) => void
    dataLayer?: Record<string, unknown>[]
  }
}

const COOLDOWN_MINUTES = 10

export function FooterOrderForm() {
  const { t, language } = useLanguage()
  
  // Customer Info State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  })
  
  // Product Selection State
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || "deep-blue")
  const [selectedSize, setSelectedSize] = useState(products[0]?.sizes[0] || "32")
  const [qty, setQty] = useState(1)
  
  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  // Get selected product from products array
  const selectedProduct = products.find(p => p.id === selectedProductId) || products[0]
  
  // Computed values - NEVER null/undefined
  const productPrice = selectedProduct?.price || 0
  const totalPrice = productPrice * qty
  const productName = selectedProduct?.name 
    ? (language === "en" ? selectedProduct.name.en : selectedProduct.name.bn) 
    : "Unknown Product"
  const productColor = selectedProduct?.color || "N/A"
  const availableSizes = selectedProduct?.sizes || ["30", "32", "34", "36", "38"]

  // Reset size when product changes (if current size not available)
  useEffect(() => {
    if (selectedProduct && !selectedProduct.sizes.includes(selectedSize)) {
      setSelectedSize(selectedProduct.sizes[0] || "32")
    }
  }, [selectedProductId, selectedProduct, selectedSize])

  // Device-based cooldown using localStorage
  const checkCooldown = (): boolean => {
    if (typeof window === "undefined") return false
    
    const lastOrderTime = localStorage.getItem("lastOrderTime")
    if (!lastOrderTime) return false

    try {
      const timestamp = parseInt(lastOrderTime, 10)
      const now = Date.now()
      const cooldownMs = COOLDOWN_MINUTES * 60 * 1000

      if (now - timestamp < cooldownMs) {
        return true
      }
    } catch {
      return false
    }
    return false
  }

  const setCooldown = () => {
    if (typeof window === "undefined") return
    localStorage.setItem("lastOrderTime", Date.now().toString())
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setError(
        language === "en"
          ? "Please fill in all required fields."
          : "অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন।"
      )
      return
    }

    if (!selectedProductId || !selectedSize) {
      setError(
        language === "en"
          ? "Please select a product and size."
          : "অনুগ্রহ করে পণ্য এবং সাইজ নির্বাচন করুন।"
      )
      return
    }

    if (checkCooldown()) {
      setError(
        language === "en"
          ? "You have already placed an order. Please wait 10 minutes before placing another order."
          : "আপনি ইতিমধ্যে অর্ডার করেছেন। আবার অর্ডার দিতে ১০ মিনিট অপেক্ষা করুন।"
      )
      return
    }

    setIsSubmitting(true)

    trackEvent.initiateCheckout(totalPrice, [
      { id: selectedProductId, name: selectedProduct?.name.en || "Product", quantity: qty },
    ])

    // API payload with all required fields - NO null/undefined values
    const orderData = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      product: `${productName} (${productColor}, ${selectedSize}) x${qty}`,
      size: selectedSize,
      quantity: qty,
      total: totalPrice,
    }

    try {
      const response = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        setCooldown()

        // Client-side Facebook Pixel tracking
        if (typeof window !== 'undefined' && window.fbq) {
          window.fbq('track', 'Purchase', { currency: 'BDT', value: totalPrice })
        }

        // Client-side Google Analytics / GA4 tracking
        if (typeof window !== 'undefined' && window.dataLayer) {
          window.dataLayer.push({ event: 'purchase', value: totalPrice, currency: 'BDT' })
        }
        
        trackEvent.purchase(totalPrice, [
          { id: selectedProductId, name: selectedProduct?.name.en || "Product", quantity: qty, price: productPrice },
        ])

        // Show success toast
        toast({
          title: language === "en" ? "Thank You!" : "ধন্যবাদ!",
          description: language === "en" 
            ? "Your order has been placed successfully." 
            : "আপনার অর্ডারটি সফলভাবে দেওয়া হয়েছে।",
        })

        setIsSuccess(true)
      } else {
        setError(
          language === "en"
            ? "Something went wrong. Please try again."
            : "কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।"
        )
      }
    } catch {
      setError(
        language === "en"
          ? "Network error. Please try again."
          : "নেটওয়ার্ক সমস্যা। আবার চেষ্টা করুন।"
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({ name: "", phone: "", address: "" })
    setSelectedProductId(products[0]?.id || "deep-blue")
    setSelectedSize(products[0]?.sizes[0] || "32")
    setQty(1)
    setError("")
    setIsSuccess(false)
  }

  return (
    <section id="order" className="py-12 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-3 md:mb-4 text-balance">
            {t("Order Your Premium Jeans", "প্রিমিয়াম জিন্স অর্ডার করুন")}
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            {t("Free home delivery across Bangladesh", "সারা বাংলাদেশে ফ্রি হোম ডেলিভা���ি")}
          </p>
        </div>

        <Card className="overflow-hidden border-gold/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-navy to-denim text-white py-4">
            <CardTitle className="flex items-center justify-center gap-2 text-lg md:text-xl font-serif h-7 leading-none">
              <ShoppingBag className="h-5 w-5 flex-shrink-0" />
              <span className="flex items-center">{t("Order Form", "অর্ডার ফর্ম")}</span>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-4 md:p-6">
            {isSuccess ? (
              <div className="py-12 text-center animate-fade-in">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center animate-scale-in">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-4">
                  {t("Your order has been confirmed!", "আপনার অর্ডারটি কনফার্ম হয়েছে।")}
                </h3>
                <p className="text-muted-foreground mb-2">
                  {t("We will contact you shortly for delivery.", "ডেলিভারির জন্য শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।")}
                </p>
                <p className="text-muted-foreground">
                  <strong>{t("Please do not order the same product twice.", "দয়া করে একই প্রোডাক্ট দ্বিতীয়বার অর্ডার করবেন না।")}</strong>
                </p>
                <Button onClick={resetForm} className="mt-6 bg-gold hover:bg-gold/90 text-navy">
                  {t("Place Another Order", "আরেকটি অর্ডার দিন")}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Free Delivery Badge */}
                <div className="flex items-center justify-center gap-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <Gift className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">
                    {t("FREE HOME DELIVERY", "ফ্রি হোম ডেলিভারি")}
                  </span>
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                {/* SECTION 1: Customer Information */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-muted-foreground border-b pb-2">
                    {t("Customer Information", "গ্রাহকের তথ্য")}
                  </h4>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="footer-name">{t("Full Name", "পুরো নাম")} *</Label>
                      <Input
                        id="footer-name"
                        placeholder={t("Enter your full name", "আপনার পুরো নাম লিখুন")}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="footer-phone">{t("Phone Number", "ফোন নম্বর")} *</Label>
                      <Input
                        id="footer-phone"
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="footer-address">{t("Delivery Address", "ডেলিভারি ঠিকানা")} *</Label>
                    <Input
                      id="footer-address"
                      placeholder={t("Enter your full address with area, city", "আপনার সম্পূর্ণ ঠিকানা লিখুন এলাকা, শহরসহ")}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>
                </div>

                {/* SECTION 2: Product Selection */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-muted-foreground border-b pb-2">
                    {t("Product Selection", "পণ্য নির্বাচন")}
                  </h4>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t("Product", "পণ্য")}</Label>
                      <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                        <SelectTrigger className="h-12 text-base w-full" style={{ fontSize: '16px' }}>
                          <SelectValue placeholder={t("Select product", "পণ্য নির্বাচন করুন")} />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px] w-[var(--radix-select-trigger-width)]" position="popper" sideOffset={4}>
                          {products.map((product) => (
                            <SelectItem key={product.id} value={product.id} className="py-3 text-base">
                              {language === "en" ? product.name.en : product.name.bn} - ৳{product.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>{t("Size", "সাইজ")}</Label>
                      <Select value={selectedSize} onValueChange={setSelectedSize}>
                        <SelectTrigger className="h-12 text-base w-full" style={{ fontSize: '16px' }}>
                          <SelectValue placeholder={t("Select size", "সাইজ নির্বাচন করুন")} />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px] w-[var(--radix-select-trigger-width)]" position="popper" sideOffset={4}>
                          {availableSizes.map((size) => (
                            <SelectItem key={size} value={size} className="py-3 text-base">
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* SECTION 3: Order Summary */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-muted-foreground border-b pb-2">
                    {t("Order Summary", "অর্ডার সারাংশ")}
                  </h4>

                  <div className="flex gap-4 p-4 bg-secondary/50 rounded-lg">
                    <div className="relative w-20 h-24 rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={selectedProduct?.image || "/images/product-deep-blue.jpg"}
                        alt={productName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm md:text-base">{productName}</h4>
                      <p className="text-xs text-muted-foreground">
                        {productColor} | {t("Size", "সাইজ")}: {selectedSize}
                      </p>
                      
                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">{t("Qty", "সংখ্যা")}:</span>
                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => setQty(Math.max(1, qty - 1))}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm font-medium">{qty}</span>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => setQty(qty + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Dynamic Total Price */}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">৳{productPrice} x {qty} =</span>
                        <span className="text-xl font-bold text-gold">৳{totalPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cash on Delivery Notice */}
                <div className="flex items-center gap-2 p-3 bg-gold/10 rounded-lg border border-gold/20">
                  <Truck className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium">
                    {t("Cash On Delivery Available", "ক্যাশ অন ডেলিভারি সুবিধা")}
                  </span>
                </div>

                {/* Order Now Button with Pulse Animation */}
                <Button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold py-6 text-lg btn-pulse"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      {t("Placing Order...", "অর্ডার দেওয়া হচ্ছে...")}
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      {t("Order Now", "এখনই অর্ডার করুন")}
                    </>
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
