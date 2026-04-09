import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Unique Point | প্রিমিয়াম ডেনিম জিন্স বাংলাদেশ',
  description: 'আধুনিক পুরুষদের জন্য প্রিমিয়াম স্ট্রেচ ডেনিম জিন্স। রপ্তানি মান, আরামদায়ক, স্টাইলিশ এবং দীর্ঘস্থায়ী। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।',
  keywords: ['denim jeans', 'mens jeans', 'bangladesh', 'premium jeans', 'stretch denim', 'unique point', 'জিন্স', 'ডেনিম'],
  openGraph: {
    title: 'Unique Point | প্রিমিয়াম ডেনিম জিন্স',
    description: 'বাংলাদেশে আধুনিক পুরুষদের জন্য প্রিমিয়াম স্ট্রেচ ডেনিম জিন্স',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0a0a14' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a14' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {/* Google Analytics 4 / dataLayer initialization */}
        <Script 
          id="ga4-datalayer" 
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];`
          }}
        />
        
        {/* Meta Pixel Code - ID: 1366059975232349 */}
        <Script 
          id="facebook-pixel" 
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1366059975232349');
              fbq('track', 'PageView');
            `
          }}
        />
        
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
