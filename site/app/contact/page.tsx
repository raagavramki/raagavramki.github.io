import type { Metadata } from "next"

import LandingContact from "@/components/LandingContact"

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact/" },
  description: "Get in touch with Raagav Ramakrishnan about research collaborations and engineering roles.",
}

export default function ContactPage() {
  return (
    <main id="main" className="container py-16 md:py-24">
      <LandingContact page />
    </main>
  )
}
