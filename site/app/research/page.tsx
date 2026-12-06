import Link from "next/link"
import PublicationEntry from "@/components/PublicationEntry"
import { publications } from "@/lib/content"

export const metadata = { title: "HCI research", alternates: { canonical: "/research/" } }

export default function ResearchPage() {
  return (
    <main id="main" className="container max-w-4xl py-16">
      <h1 className="mb-10">HCI research</h1>
      <section className="folio-section">
        <h2 className="one-line">How young adults in urban India make fitness tracking their own</h2>
        <p>Published at CHI EA 2026. A watch can count steps while a notebook records a workout. In 24 interviews and gym visits, we studied how people assembled their own routines and how they adapted tracking when life changed.</p>
        <Link className="story-link" href="/research/adaptive-fitness-tracking/">Read the case study</Link>
      </section>
      <section className="folio-section" id="publications">
        <h2>Publications</h2>
        {publications.map(pub => <PublicationEntry key={pub.id} pub={pub} />)}
      </section>
      <section className="folio-section" id="current">
        <h2>Dating profiles and self-presentation (ongoing)</h2>
        <p>I’ve conducted five interviews with dating-app users in urban India about the choices behind their profiles. I’m interested in what they want others to see, how they decide which suggestions to accept, and where AI assistance fits into that process.</p>
      </section>
    </main>
  )
}
