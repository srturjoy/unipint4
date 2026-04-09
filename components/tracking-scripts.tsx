"use client"

import Script from "next/script"

// ============================================
// TRACKING CONFIGURATION
// Replace these with your actual tracking IDs
// ============================================
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-XXXXXXX"
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"
// Facebook Pixel ID is hardcoded as per requirements
const FB_PIXEL_ID = "1366059975232349"

// ============================================
// TRACKING SCRIPTS COMPONENT
// ============================================
export function TrackingScripts() {
  // Only load tracking in production
  if (process.env.NODE_ENV !== "production") {
    return null
  }

  return (
    <>
      {/* Google Tag Manager */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `,
        }}
      />

      {/* Google Analytics 4 */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `,
        }}
      />

      {/* Meta Pixel */}
      <Script
        id="fb-pixel"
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
            fbq('init', '${FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />

    </>
  )
}

// ============================================
// TRACKING EVENT HELPERS
// Standard e-commerce events for GA4 and Meta Pixel
// ============================================

type WindowWithTracking = Window & {
  gtag?: (...args: unknown[]) => void
  fbq?: (...args: unknown[]) => void
  dataLayer?: unknown[]
}

/**
 * Track View Content Event
 * Call when a user views a product or page
 */
function trackViewContent(content: { id: string; name: string; value: number }) {
  if (typeof window === "undefined") return
  const win = window as WindowWithTracking

  // GA4
  win.gtag?.("event", "view_item", {
    items: [{ item_id: content.id, item_name: content.name, price: content.value }],
    currency: "BDT",
    value: content.value,
  })

  // Meta Pixel
  win.fbq?.("track", "ViewContent", {
    content_ids: [content.id],
    content_name: content.name,
    value: content.value,
    currency: "BDT",
  })
}

/**
 * Track Add to Cart Event
 * Call when a user adds a product to their order
 */
function trackAddToCart(item: { id: string; name: string; value: number; quantity: number }) {
  if (typeof window === "undefined") return
  const win = window as WindowWithTracking

  // GA4
  win.gtag?.("event", "add_to_cart", {
    items: [{ item_id: item.id, item_name: item.name, price: item.value, quantity: item.quantity }],
    currency: "BDT",
    value: item.value * item.quantity,
  })

  // Meta Pixel
  win.fbq?.("track", "AddToCart", {
    content_ids: [item.id],
    content_name: item.name,
    value: item.value * item.quantity,
    currency: "BDT",
  })
}

/**
 * Track Initiate Checkout Event
 * Call when a user starts the checkout process
 */
function trackInitiateCheckout(value: number, items: Array<{ id: string; name: string; quantity: number }>) {
  if (typeof window === "undefined") return
  const win = window as WindowWithTracking

  // GA4
  win.gtag?.("event", "begin_checkout", {
    value,
    currency: "BDT",
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      quantity: item.quantity,
    })),
  })

  // Meta Pixel
  win.fbq?.("track", "InitiateCheckout", {
    value,
    currency: "BDT",
    num_items: items.reduce((sum, item) => sum + item.quantity, 0),
  })
}

/**
 * Track Purchase Event
 * Call when a user completes an order
 */
function trackPurchase(value: number, items: Array<{ id: string; name: string; quantity: number; price: number }>) {
  if (typeof window === "undefined") return
  const win = window as WindowWithTracking

  // GA4
  win.gtag?.("event", "purchase", {
    transaction_id: `txn_${Date.now()}`,
    value,
    currency: "BDT",
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
  })

  // Meta Pixel
  win.fbq?.("track", "Purchase", {
    value,
    currency: "BDT",
    num_items: items.reduce((sum, item) => sum + item.quantity, 0),
    content_ids: items.map((item) => item.id),
  })
}

// Export all tracking functions
export const trackEvent = {
  viewContent: trackViewContent,
  addToCart: trackAddToCart,
  initiateCheckout: trackInitiateCheckout,
  purchase: trackPurchase,
}
