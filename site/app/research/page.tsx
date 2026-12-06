import Link from "next/link"
import PublicationEntry from "@/components/PublicationEntry"
import { publications } from "@/lib/content"

export const metadata = { title: "HCI Research", alternates: { canonical: "/research/" } }

export default function ResearchPage() {
  return (
    <main id="main" className="container max-w-4xl py-16">
      <h1 className="mb-10">HCI Research</h1>
      <section className="folio-section">
        <p className="label">CHI EA 2026 · Field research</p>
        <h2>How young adults in urban India make fitness tracking their own</h2>
        <p>A watch can count steps while a notebook records a workout. In interviews and gym visits, we studied how people assembled their own routines and when they chose to put a tracker away.</p>
        <Link className="story-link" href="/research/adaptive-fitness-tracking/">From fieldwork to the poster and beyond →</Link>
      </section>
      <section className="folio-section" id="publications">
        <h2>Publications</h2>
        {publications.map(pub => <PublicationEntry key={pub.id} pub={pub} />)}
      </section>
      <section className="folio-section" id="current">
        <p className="label">Current research</p>
        <h2>Dating profiles and self-presentation</h2>
        <p>I’ve conducted five interviews with dating-app users in urban India about the choices behind their profiles. I’m interested in what they want others to see, how they decide which suggestions to accept, and where AI assistance fits into that process.</p>
      </section>
    </main>
  )
}
