"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus, Trash2, CheckCircle, Truck, Loader2, AlertCircle, Gift } from "lucide-react"
import { trackEvent } from "./tracking-scripts"
import { toast } from "@/hooks/use-toast"

// Extend window interface for tracking pixels
declare global {
  interface Window {
    fbq?: (action: string, event: string, params?: Record<string, unknown>) => void
    dataLayer?: Record<string, unknown>[]
  }
}

interface OrderItem {
  productId: string
  name: string
  color: string
  size: string
  quantity: number
  price: number
}

interface OrderFormProps {
  orderItems: OrderItem[]
  setOrderItems: React.Dispatch<React.SetStateAction<OrderItem[]>>
}

const COOLDOWN_MINUTES = 10

export function OrderForm({ orderItems, setOrderItems }: OrderFormProps) {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const updateItemQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return
    const newItems = [...orderItems]
    newItems[index].quantity = newQuantity
    setOrderItems(newItems)
  }

  const removeItem = (index: number) => {
    setOrderItems(orderItems.filter((_, i) => i !== index))
  }

  const checkCooldown = (phone: string): boolean => {
    if (typeof window === "undefined") return false
    
    const cooldownData = localStorage.getItem("orderCooldown")
    if (!cooldownData) return false

    try {
      const { phone: storedPhone, timestamp } = JSON.parse(cooldownData)
      const now = Date.now()
      const cooldownMs = COOLDOWN_MINUTES * 60 * 1000

      if (now - timestamp < cooldownMs) {
        if (storedPhone === phone || !phone) {
          return true
        }
      }
    } catch {
      return false
    }
    return false
  }

  const setCooldown = (phone: string) => {
    if (typeof window === "undefined") return
    localStorage.setItem(
      "orderCooldown",
      JSON.stringify({ phone, timestamp: Date.now() })
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (orderItems.length === 0) return
    setError("")

    if (checkCooldown(formData.phone)) {
      setError(
        language === "en"
          ? "Please wait 10 minutes before placing another order with the same phone number."
          : "একই ফোন নম্বর দিয়ে আবার অর্ডার করতে অনুগ্রহ করে ১০ মিনিট অপেক্ষা করুন।"
      )
      return
    }

    setIsSubmitting(true)

    trackEvent.initiateCheckout(
      totalPrice,
      orderItems.map((item) => ({
        id: item.productId,
        name: item.name,
        quantity: item.quantity,
      }))
    )

    // Build product string and calculate total quantity
    const productString = orderItems
      .map((item) => `${item.name} (${item.color}, ${item.size}) x${item.quantity}`)
      .join("; ")
    const totalQuantity = orderItems.reduce((sum, item) => sum + item.quantity, 0)
    const sizeString = orderItems.map((item) => item.size).join(", ")

    const orderData = {
      name: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      product: productString,
      size: sizeString,
      quantity: totalQuantity,
      total: totalPrice,
    }

    try {
      const response = await fetch("/api/submit-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        setCooldown(formData.phone)

        // Client-side Facebook Pixel tracking
        if (typeof window !== 'undefined' && window.fbq) {
          window.fbq('track', 'Purchase', { currency: 'BDT', value: totalPrice })
        }

        // Client-side Google Analytics / GA4 tracking
        if (typeof window !== 'undefined' && window.dataLayer) {
          window.dataLayer.push({ event: 'purchase', value: totalPrice, currency: 'BDT' })
        }

        trackEvent.purchase(
          totalPrice,
          orderItems.map((item) => ({
            id: item.productId,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          }))
        )

        // Show success toast
        toast({
          title: language === "en" ? "Thank You!" : "ধন্যবাদ!",
          description: language === "en" 
            ? "Your order has been placed successfully." 
            : "আপনার অর্ডারটি সফলভাবে দেওয়া হয়েছে।",
        })

        // Clear form
        setFormData({
          fullName: "",
          phone: "",
          address: "",
        })
        setOrderItems([])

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

  useEffect(() => {
    trackEvent.viewContent({
      id: "order-form",
      name: "Order Form View",
      value: 0,
    })
  }, [])

  if (isSuccess) {
    return (
      <section id="order" className="py-16 md:py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto">
            <Card className="border-gold/30 bg-card animate-fade-in">
              <CardContent className="pt-12 pb-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center animate-scale-in">
                  <CheckCircle className="h-10 w-10 text-green-500" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">
                  আপনার অর্ডারটি কনফার্ম হয়েছে।
                </h3>
                <p className="text-muted-foreground">
                  <strong>দয়া করে একই প্রোডাক্ট দ্বিতীয়বার অর্ডার করবেন না।</strong>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="order" className="py-10 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12 animate-fade-in">
          <h2 className="font-serif text-xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
            {t("Place Your Order", "আপনার অর্ডার দিন")}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-xs md:text-base">
            {t(
              "Fill out the form below and we will deliver to your doorstep.",
              "নিচের ফর্মটি পূরণ করুন এবং আমরা আপনার দরজায় পৌঁছে দেব।"
            )}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
            {/* Order Form */}
            <div className="animate-fade-in-up">
              <Card className="bg-card border-border">
                <CardHeader className="pb-3 md:pb-6">
                  <CardTitle className="font-serif text-base md:text-xl">
                    {t("Your Information", "আপনার তথ্য")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Free Delivery Badge */}
                  <div className="flex items-center justify-center gap-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20 mb-4">
                    <Gift className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      {t("FREE HOME DELIVERY", "ফ্রি হোম ডেলিভারি")}
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                    {error && (
                      <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                        <p className="text-xs md:text-sm text-destructive">{error}</p>
                      </div>
                    )}

                    <div className="space-y-1.5 md:space-y-2">
                      <Label htmlFor="fullName" className="text-xs md:text-sm">{t("Full Name", "পুরো নাম")}</Label>
                      <Input
                        id="fullName"
                        placeholder={t("Enter your full name", "আপনার পুরো নাম লিখুন")}
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                        className="text-sm"
                      />
                    </div>

                    <div className="space-y-1.5 md:space-y-2">
                      <Label htmlFor="phone" className="text-xs md:text-sm">{t("Phone Number", "ফোন নম্বর")}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="text-sm"
                      />
                    </div>

                    <div className="space-y-1.5 md:space-y-2">
                      <Label htmlFor="address" className="text-xs md:text-sm">{t("Delivery Address", "ডেলিভারি ঠিকানা")}</Label>
                      <Input
                        id="address"
                        placeholder={t("Enter your full address", "আপনার সম্পূর্ণ ঠিকানা লিখুন")}
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                        className="text-sm"
                      />
                    </div>

                    <div className="flex items-center gap-2 p-2 md:p-3 bg-gold/10 rounded-lg border border-gold/20">
                      <Truck className="h-4 w-4 md:h-5 md:w-5 text-gold" />
                      <span className="text-xs md:text-sm font-medium">
                        {t("Cash On Delivery Available", "ক্যাশ অন ডেলিভারি সুবিধা")}
                      </span>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold/90 text-navy font-semibold py-5 md:py-6 text-sm md:text-lg btn-pulse"
                      disabled={orderItems.length === 0 || isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 md:h-5 md:w-5 mr-2 animate-spin" />
                          {t("Placing Order...", "অর্ডার দেওয়া হচ্ছে...")}
                        </>
                      ) : (
                        t("Order Now", "এখনই অর্ডার করুন")
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <Card className="bg-card border-border h-fit lg:sticky lg:top-24">
                <CardHeader className="pb-3 md:pb-6">
                  <CardTitle className="font-serif text-base md:text-xl">
                    {t("Order Summary", "অর্ডার সারসংক্ষেপ")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {orderItems.length === 0 ? (
                    <p className="text-muted-foreground text-center py-6 md:py-8 text-xs md:text-sm">
                      {t("No items in order yet", "এখনো কোনো পণ্য যোগ করা হয়নি")}
                    </p>
                  ) : (
                    <div>
                      <div className="space-y-2 md:space-y-3">
                        {orderItems.map((item, index) => (
                          <div
                            key={`${item.productId}-${item.size}`}
                            className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-secondary/50 rounded-lg animate-fade-in"
                          >
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-xs md:text-sm truncate">{item.name}</p>
                              <p className="text-[10px] md:text-xs text-muted-foreground">
                                {item.color} | {t("Size", "সাইজ")}: {item.size}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 md:h-6 md:w-6"
                                onClick={() => updateItemQuantity(index, item.quantity - 1)}
                              >
                                <Minus className="h-2.5 w-2.5 md:h-3 md:w-3" />
                              </Button>
                              <span className="w-4 md:w-5 text-center text-xs md:text-sm">{item.quantity}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 md:h-6 md:w-6"
                                onClick={() => updateItemQuantity(index, item.quantity + 1)}
                              >
                                <Plus className="h-2.5 w-2.5 md:h-3 md:w-3" />
                              </Button>
                            </div>
                            <p className="font-semibold text-xs md:text-sm w-14 md:w-16 text-right">
                              ৳{item.price * item.quantity}
                            </p>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-5 w-5 md:h-6 md:w-6 text-destructive hover:text-destructive"
                              onClick={() => removeItem(index)}
                            >
                              <Trash2 className="h-2.5 w-2.5 md:h-3 md:w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-muted-foreground text-xs md:text-sm">{t("Subtotal", "সাবটোটাল")}</span>
                          <span className="text-xs md:text-sm">৳{totalPrice}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-muted-foreground text-xs md:text-sm">{t("Delivery", "ডেলিভারি")}</span>
                          <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-green-500/20 text-[10px] md:text-xs">
                            {t("Free", "ফ্রি")}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <span className="font-semibold text-sm md:text-base">{t("Total", "মোট")}</span>
                          <span className="font-bold text-lg md:text-xl text-gold">৳{totalPrice}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
