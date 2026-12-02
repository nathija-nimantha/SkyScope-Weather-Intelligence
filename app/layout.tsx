import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })

const description = "Live conditions, hourly and multi-day forecasts, air quality and more for any city."

export const metadata: Metadata = {
  metadataBase: new URL("https://sky-scope-weather-intelligence.vercel.app"),
  title: "SkyScope — Weather Intelligence",
  description,
  applicationName: "SkyScope",
  openGraph: {
    type: "website",
    siteName: "SkyScope",
    title: "SkyScope — Weather Intelligence",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "SkyScope — Weather Intelligence",
    description,
  },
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
