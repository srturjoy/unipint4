"use client"

import { useLanguage } from "@/components/language-context"
import { Button } from "@/components/ui/button"
import { Star, ShoppingBag } from "lucide-react"

const reviews = [
  { 
    name: { en: "Rakib H.", bn: "রাকিব এইচ." },
    text: { 
      en: "The fabric is incredibly soft and comfortable, thank you Unique Point!", 
      bn: "প্রোডাক্টের কাপড় অনেক সফট এবং আরামদায়ক, ধন্যবাদ ইউনিক পয়েন্ট।" 
    }
  },
  { 
    name: { en: "Tanvir A.", bn: "তানভীর এ." },
    text: { 
      en: "The fitting is absolutely perfect, delivery was super fast!", 
      bn: "ফিটিং একদম পারফেক্ট, ডেলিভারি খুব দ্রুত পেয়েছি।" 
    }
  },
  { 
    name: { en: "Rifat K.", bn: "রিফাত কে." },
    text: { 
      en: "Color hasn't faded even after 1 year, 100% recommended!", 
      bn: "কালার ১ বছরেও ফেইড হয়নি, ১০০% রিকমেন্ডেড!" 
    }
  },
  { 
    name: { en: "Shuvo M.", bn: "শুভ এম." },
    text: { 
      en: "Premium quality pants, best value for the price.", 
      bn: "প্রিমিয়াম কোয়ালিটির প্যান্ট, দাম অনুযায়ী সেরা।" 
    }
  },
  { 
    name: { en: "Mahfuz R.", bn: "মাহফুজ আর." },
    text: { 
      en: "The jeans look amazing, fitting turned out perfect!", 
      bn: "ভাই প্যান্ট টা অনেক সুন্দর, ফিটিং একদম পারফেক্ট হয়েছে।" 
    }
  },
  { 
    name: { en: "Naeem S.", bn: "নাঈম এস." },
    text: { 
      en: "Quality is much higher than the price, highly recommended!", 
      bn: "দামের তুলনায় কোয়ালিটি অনেক বেশি, রিকমেন্ডেড!" 
    }
  },
  { 
    name: { en: "Imran H.", bn: "ইমরান এইচ." },
    text: { 
      en: "The stretch fabric is very comfortable, can wear all day.", 
      bn: "স্ট্রেচ ফেব্রিক টা অনেক আরামদায়ক, সারাদিন পরা যায়।" 
    }
  },
  { 
    name: { en: "Kamrul I.", bn: "কামরুল আই." },
    text: { 
      en: "Color is original, hasn't changed even after washing.", 
      bn: "কালার একদম অরিজিনাল আছে, ওয়াশেও চেঞ্জ হয়নি।" 
    }
  },
  { 
    name: { en: "Fahim A.", bn: "ফাহিম এ." },
    text: { 
      en: "This is my 3rd order, always satisfied with quality!", 
      bn: "আমার ৩য় অর্ডার, সবসময় কোয়ালিটিতে সন্তুষ্ট!" 
    }
  },
  { 
    name: { en: "Jubayer K.", bn: "জুবায়ের কে." },
    text: { 
      en: "No problem with cash on delivery, excellent service!", 
      bn: "ক্যাশ অন ডেলিভারিতে কোনো সমস্যা হয়নি, দারুণ সার্ভিস!" 
    }
  },
  { 
    name: { en: "Arif M.", bn: "আরিফ এম." },
    text: { 
      en: "Perfect for office, has a nice formal look.", 
      bn: "অফিসের জন্য একদম পারফেক্ট, ফর্মাল লুক আছে।" 
    }
  },
  { 
    name: { en: "Shakil R.", bn: "শাকিল আর." },
    text: { 
      en: "Fabric is breathable, comfortable even in heat.", 
      bn: "ফেব্রিক ব্রেথেবল, গরমেও আরামদায়ক।" 
    }
  },
  { 
    name: { en: "Saiful I.", bn: "সাইফুল আই." },
    text: { 
      en: "Stitching quality is excellent, seems very durable.", 
      bn: "স্টিচিং কোয়ালিটি অনেক ভালো, দীর্ঘস্থায়ী মনে হচ্ছে।" 
    }
  },
  { 
    name: { en: "Milon H.", bn: "মিলন এইচ." },
    text: { 
      en: "Bought one got one free in combo, great value for money!", 
      bn: "একটা কিনে আরেকটা ফ্রি পেলাম কম্বোতে, ভ্যালু ফর মানি!" 
    }
  },
  { 
    name: { en: "Rahat A.", bn: "রাহাত এ." },
    text: { 
      en: "Customer service was very helpful in size selection.", 
      bn: "কাস্টমার সার্ভিস অনেক হেল্পফুল ছিল সাইজ সিলেক্টে।" 
    }
  },
  { 
    name: { en: "Nayeem K.", bn: "নাঈম কে." },
    text: { 
      en: "Pants are exactly like the picture, no complaints at all.", 
      bn: "প্যান্ট টা ছবির মতোই এসেছে, কোনো অভিযোগ নেই।" 
    }
  },
  { 
    name: { en: "Ashiq M.", bn: "আশিক এম." },
    text: { 
      en: "Slim fit is perfect, gives a modern stylish look.", 
      bn: "স্লিম ফিট একদম পারফেক্ট, মডার্ন লুক দিচ্ছে।" 
    }
  },
  { 
    name: { en: "Zahid R.", bn: "জাহিদ আর." },
    text: { 
      en: "Delivery person was polite, package was well packed.", 
      bn: "ডেলিভারি ভাই বিনয়ী ছিল, প্যাকেজিং ভালো ছিল।" 
    }
  },
  { 
    name: { en: "Habib S.", bn: "হাবিব এস." },
    text: { 
      en: "Quality jeans at this price is rare, highly recommend!", 
      bn: "এই দামে এত ভালো জিন্স পাওয়া রেয়ার, হাইলি রিকমেন্ড!" 
    }
  },
  { 
    name: { en: "Touhid A.", bn: "তৌহিদ এ." },
    text: { 
      en: "Bought 2 in combo deal, both are excellent quality!", 
      bn: "২টা নিয়েছি কম্বোতে, দুইটাই এক্সিলেন্ট কোয়ালিটি!" 
    }
  },
]

// Split reviews into two rows
const row1Reviews = reviews.slice(0, 10)
const row2Reviews = reviews.slice(10, 20)

interface Review {
  name: { en: string; bn: string }
  text: { en: string; bn: string }
}

function ReviewCard({ review }: { review: Review }) {
  const { language } = useLanguage()
  
  return (
    <div className="flex-shrink-0 w-[220px] md:w-[280px] mx-1.5 md:mx-2 p-2.5 md:p-3 bg-card rounded-lg border border-border shadow-sm">
      <div className="flex items-center gap-0.5 mb-1.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-2.5 w-2.5 md:h-3 md:w-3 fill-gold text-gold" />
        ))}
      </div>
      <p className="text-[10px] md:text-xs text-foreground mb-1.5 line-clamp-2 leading-relaxed">
        &quot;{language === "en" ? review.text.en : review.text.bn}&quot;
      </p>
      <p className="text-[9px] md:text-xs text-muted-foreground font-medium">
        - {language === "en" ? review.name.en : review.name.bn}
      </p>
    </div>
  )
}

export function ReviewsSection() {
  const { t } = useLanguage()

  const scrollToOrder = () => {
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="reviews" className="py-8 md:py-16 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-4 md:mb-8">
        <div className="text-center">
          <h2 className="font-serif text-lg md:text-3xl lg:text-4xl font-bold mb-1 md:mb-4">
            {t("Customer Reviews", "গ্রাহক মতামত")}
          </h2>
          <p className="text-muted-foreground text-[10px] md:text-base">
            {t("What our happy customers say", "আমাদের সন্তুষ্ট গ্রাহকরা কি বলছেন")}
          </p>
        </div>
      </div>

      {/* Auto-scrolling marquee - Row 1 */}
      <div className="relative mb-2 md:mb-4 overflow-hidden">
        <div className="flex animate-marquee hover:pause">
          {/* First set of reviews */}
          {row1Reviews.map((review, index) => (
            <ReviewCard key={`r1-a-${index}`} review={review} />
          ))}
          {/* Duplicate for seamless loop */}
          {row1Reviews.map((review, index) => (
            <ReviewCard key={`r1-b-${index}`} review={review} />
          ))}
        </div>
      </div>

      {/* Auto-scrolling marquee - Row 2 (reverse direction) */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee-reverse hover:pause">
          {/* First set of reviews */}
          {row2Reviews.map((review, index) => (
            <ReviewCard key={`r2-a-${index}`} review={review} />
          ))}
          {/* Duplicate for seamless loop */}
          {row2Reviews.map((review, index) => (
            <ReviewCard key={`r2-b-${index}`} review={review} />
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="container mx-auto px-4">
        <div className="text-center mt-6 md:mt-12">
          <Button
            size="lg"
            onClick={scrollToOrder}
            className="bg-gold hover:bg-gold/90 text-navy font-semibold text-xs md:text-lg px-5 md:px-8 py-4 md:py-6 rounded-full shadow-lg shadow-gold/20 transition-all hover:scale-105"
          >
            <ShoppingBag className="h-3.5 w-3.5 md:h-5 md:w-5 mr-1.5 md:mr-2" />
            {t("Order Now", "এখনই অর্ডার করুন")}
          </Button>
        </div>
      </div>
    </section>
  )
}
