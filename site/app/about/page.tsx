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
  description: "How I came to HCI and machine learning from electronics at IIIT Hyderabad, with photographs and the books I have read.",
})

export default function AboutPage() {
  return (
    <main id="main" className="container max-w-5xl py-16">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <h1>About me</h1>
          <p>I studied electronics and communication engineering at IIIT Hyderabad and graduated in December 2026. I came to machine learning through a small frustration. I asked a model to transcribe a handwritten exam, and it could read my handwriting but kept getting the exponents wrong. I wanted to know why.</p>
          <p>At Hitbase, I trained a brain tumor segmentation model and built a viewer for its predictions. The next questions needed a clinical partner. In my fitness research, I got to start with people directly. In our follow-up interviews and focus groups, hearing how festivals and family obligations reshape what people log changed what I thought a good tracker should support.</p>
          <p>I want to work as a human–AI interaction researcher who can carry a question from fieldwork through to a working system and back to the people using it. My research did not stop at graduation: I am still working on the fitness follow-up and on a study of dating profiles. In the fitness work, my design implications stopped at recommendations. I want to implement and test them. When someone gets help deciding how to present themselves, which decisions still feel like their own?</p>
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
