import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })

export const metadata: Metadata = {
  title: "SkyScope — Weather Intelligence",
  description: "Live conditions, hourly and multi-day forecasts, air quality and more for any city.",
}

export const viewport: Viewport = {
  themeColor: "#0a1630",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
