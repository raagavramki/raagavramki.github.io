import Album from "@/components/Album"
import BookShelf from "@/components/BookShelf"
import { books } from "@/lib/data/books"
import gallery from "@/lib/data/gallery.json"
import Link from "next/link"
import Image from "next/image"
import { pageMeta } from "@/lib/seo"

const portrait = { src: "/images/portrait.webp", width: 788, height: 1400 }

export const metadata = pageMeta({
  path: "/about/",
  title: "About",
  description: "About Raagav Ramakrishnan: HCI research, machine learning, photography, debate and a shelf of books.",
})

export default function AboutPage() {
  return (
    <main id="main" className="container max-w-5xl py-16">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <h1>About me</h1>
          <p>I’m an HCI researcher and machine learning engineer. I studied Electronics and Communication Engineering at IIIT Hyderabad.</p>
          <p>My research is about the small ways people bend technology to fit their lives: a paper notebook kept next to a smartwatch, or the choices behind a dating profile. For the fitness study, that meant interviews and field visits to gyms in Hyderabad and Gwalior.</p>
          <p>I also like building things from scratch. I’ve trained a small language model on English, Tamil and Mizo, and made a viewer that lays a tumor segmentation over the MRI scan it came from. At Synarchy Consulting, I research how AI is affecting work and earnings in Africa.</p>
        </div>
        <Image src={portrait} alt="Raagav Ramakrishnan" className="w-full max-w-xs rounded-sm" />
      </div>
      <section className="mt-12 folio-section interests-page">
        <h2>Outside work</h2>
        <p>I enjoy photography, hiking and spending time in nature.</p>
        <h3>Photography</h3>
        <Album entries={gallery.photography} />
        <h3>Reading</h3>
        <p>My shelves lean towards psychology and literature. Albert Camus is a writer I keep returning to. Drag the shelf or use the arrow keys, and select the book in front to open it.</p>
        <BookShelf books={books} initial={books.findIndex((b) => b.slug === "stranger")} />
        <details className="shelf-list">
          <summary>All {books.length} books as a list</summary>
          <ul>{books.map((b) => <li key={b.slug}>{b.title} <span>by {b.author}</span></li>)}</ul>
        </details>
        <h3>Debate</h3>
        <p>At IIIT Hyderabad I led weekly debate sessions and competed alongside the people I helped train.</p>
        <Album entries={gallery.debate} />
      </section>
      <Link href="/resume/" className="story-link">View my CV</Link>
    </main>
  )
}
