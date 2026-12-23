import "./globals.css"
import type { Metadata } from "next"
import { Instrument_Serif, IBM_Plex_Mono, DM_Sans } from "next/font/google"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { SITE_URL, pageMeta } from "@/lib/seo"

// Optimized: Only load weights actually used
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"], // Removed 300 (not used)
  variable: "--font-sans",
  display: "swap",
})

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"], // Removed 500 (not used)
  variable: "--font-mono",
  display: "swap",
})

const DESCRIPTION =
  "HCI and human–AI interaction research, and machine learning engineering, by Raagav Ramakrishnan. CHI EA 2026. IIIT Hyderabad."

export const metadata: Metadata = {
  ...pageMeta({ path: "/", title: "Raagav Ramakrishnan", description: DESCRIPTION }),
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Raagav Ramakrishnan | HCI research & ML systems",
    template: "%s | Raagav Ramakrishnan",
  },
  keywords: [
    "Human-Computer Interaction",
    "HCI",
    "Human-AI interaction",
    "Social computing",
    "Digital health",
    "Machine Learning",
    "ML systems",
    "IIIT Hyderabad",
    "Raagav Ramakrishnan",
  ],
  authors: [{ name: "Raagav Ramakrishnan" }],
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} ${mono.variable} antialiased`}>

        {/* All content above shader */}
        <div className="relative z-10">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
