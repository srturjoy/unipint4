// Cloudflare Workers / Vercel Edge Runtime - Standard Web APIs only
export const runtime = 'edge';

import { NextRequest, NextResponse } from "next/server"

// Google Sheets webhook URL
const SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbw5ufuqjTNjavOVIuXWKxOQFq9lmg2fMgI9CwpFqpOLOKEDpnx2_9vdMFXNKXJq8Zpi/exec"

// Helper to ensure no N/A or undefined values
function sanitizeValue(value: unknown, fallback: string = "Not Provided"): string {
  if (value === null || value === undefined || value === "" || value === "N/A" || value === "undefined") {
    return fallback
  }
  return String(value).trim()
}

// Extract client IP from request headers (Cloudflare/Vercel compatible)
function getClientIP(request: NextRequest): string {
  // Cloudflare
  const cfConnectingIP = request.headers.get('cf-connecting-ip')
  if (cfConnectingIP) return cfConnectingIP.trim()
  
  // Vercel / Standard proxies
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) return forwardedFor.split(',')[0].trim()
  
  // Vercel specific
  const realIP = request.headers.get('x-real-ip')
  if (realIP) return realIP.trim()
  
  return "Direct"
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Server-side IP and Device tracking - Cloudflare/Edge compatible
    const ip = getClientIP(request)
    const userAgent = request.headers.get('user-agent')
    const device = userAgent ? userAgent.substring(0, 200) : "Unknown Device"

    // Sanitize all incoming data - NO N/A values allowed
    // Payload: { name, phone, address, product, size, quantity, total, ip, device }
    const sanitizedData = {
      name: sanitizeValue(data.name, "No Name"),
      phone: sanitizeValue(data.phone, "No Phone"),
      address: sanitizeValue(data.address, "No Address"),
      product: sanitizeValue(data.product, "No Product"),
      size: sanitizeValue(data.size, "No Size"),
      quantity: typeof data.quantity === 'number' && data.quantity > 0 ? data.quantity : 1,
      total: typeof data.total === 'number' && data.total > 0 ? data.total : 0,
      ip: ip,
      device: device,
    }

    // Google Sheets POST with sanitized payload (non-blocking)
    // Using waitUntil pattern for edge runtime
    const sheetsPromise = fetch(SHEETS_WEBHOOK_URL, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(sanitizedData),
    }).catch((err) => {
      console.error("Google Sheets webhook error:", err)
    })

    // Wait for sheets to complete (important for data integrity)
    await sheetsPromise

    // Log order for debugging
    console.log("Order received:", JSON.stringify(sanitizedData))

    return NextResponse.json({
      success: true,
      message: "Order placed successfully",
      orderId: `UP-${Date.now()}`,
    })
  } catch (error) {
    console.error("Order submission error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to process order" },
      { status: 500 }
    )
  }
}
