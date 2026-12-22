import LandingContact from "@/components/LandingContact"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  path: "/contact/",
  title: "Contact",
  description: "Get in touch with Raagav Ramakrishnan about research collaborations and engineering roles.",
})

export default function ContactPage() {
  return (
    <main id="main" className="container py-16 md:py-24">
      <LandingContact page />
    </main>
  )
}
