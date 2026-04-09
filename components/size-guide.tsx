"use client"

import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MessageCircle, ShoppingBag } from "lucide-react"

const sizeChart = [
  { size: "30", waist: "30\"", hip: "38\"", length: "40\"" },
  { size: "32", waist: "32\"", hip: "40\"", length: "41\"" },
  { size: "34", waist: "34\"", hip: "42\"", length: "42\"" },
  { size: "36", waist: "36\"", hip: "44\"", length: "42\"" },
  { size: "38", waist: "38\"", hip: "46\"", length: "43\"" },
]

export function SizeGuide() {
  const { t, language } = useLanguage()

  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="size-guide" className="py-10 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6 md:mb-12 animate-fade-in">
            <h2 className="font-serif text-xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-4">
              {t("Size Guide", "সাইজ গাইড")}
            </h2>
            <p className="text-muted-foreground text-xs md:text-base">
              {t(
                "Find your perfect fit with our size chart",
                "আমাদের সাইজ চার্ট দিয়ে আপনার পারফেক্ট ফিট খুঁজুন"
              )}
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border overflow-hidden animate-fade-in-up">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/50">
                    <TableHead className="font-semibold text-center text-xs md:text-sm">{t("Size", "সাইজ")}</TableHead>
                    <TableHead className="font-semibold text-center text-xs md:text-sm">{t("Waist", "কোমর")}</TableHead>
                    <TableHead className="font-semibold text-center text-xs md:text-sm">{t("Hip", "হিপ")}</TableHead>
                    <TableHead className="font-semibold text-center text-xs md:text-sm">{t("Length", "দৈর্ঘ্য")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sizeChart.map((row, index) => (
                    <TableRow
                      key={row.size}
                      className="hover:bg-secondary/30 transition-colors animate-fade-in-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <TableCell className="font-medium text-center text-xs md:text-sm">{row.size}</TableCell>
                      <TableCell className="text-center text-muted-foreground text-xs md:text-sm">{row.waist}</TableCell>
                      <TableCell className="text-center text-muted-foreground text-xs md:text-sm">{row.hip}</TableCell>
                      <TableCell className="text-center text-muted-foreground text-xs md:text-sm">{row.length}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div
            className="mt-4 md:mt-6 p-3 md:p-4 bg-gold/10 border border-gold/20 rounded-lg flex items-center gap-2 md:gap-3 animate-fade-in"
          >
            <MessageCircle className="h-4 w-4 md:h-5 md:w-5 text-gold flex-shrink-0" />
            <p className="text-xs md:text-sm">
              {language === "en" ? (
                <>
                  Need help choosing size?{" "}
                  <a
                    href="https://wa.me/8801793479301"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-medium hover:underline"
                  >
                    Contact us on WhatsApp
                  </a>
                </>
              ) : (
                <>
                  সাইজ নির্বাচনে সাহায্য দরকার?{" "}
                  <a
                    href="https://wa.me/8801793479301"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-medium hover:underline"
                  >
                    WhatsApp-এ যোগাযোগ করুন
                  </a>
                </>
              )}
            </p>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-6 md:mt-8 animate-fade-in">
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
      </div>
    </section>
  )
}
