import Album from "@/components/Album"
import gallery from "@/lib/data/gallery.json"
import Link from "next/link"
import Image from "next/image"
import Photo from "@/components/Photo"

const portrait = { src: "/photos/portrait.webp", width: 788, height: 1400 }
const hikeOne = { src: "/photos/hikeOne.webp", width: 1400, height: 788 }
const hikeTwo = { src: "/photos/hikeTwo.webp", width: 1400, height: 788 }

export const metadata = { title: "About", alternates: { canonical: "/about/" } }

export default function AboutPage() {
  return (
    <main id="main" className="container max-w-5xl py-16">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <h1>About me</h1>
          <p>I study electronics and communication engineering at IIIT Hyderabad. I came to machine learning through a small frustration. I asked a model to transcribe a handwritten exam, and it could read my handwriting but kept getting the exponents wrong. I wanted to know why.</p>
          <p>At Hitbase, I trained a brain tumour segmentation model and built a viewer for its predictions. We reached a point where the next questions needed a clinical partner. In my fitness research, I got to start with people directly. Hearing why someone put their tracker away during a festival changed what I thought a good tracker should support.</p>
          <p>I want to work as a human–AI interaction researcher who can carry a question from fieldwork through to a working system and back to the people using it. My current study of dating profiles is one place to begin. When someone gets help deciding how to present themselves, which decisions still feel like their own?</p>
        </div>
        <Image src={portrait} alt="Raagav Ramakrishnan" className="w-full max-w-xs rounded-sm" />
      </div>
      <section className="mt-12 folio-section interests-page">
        <h2>Outside work</h2>
        <p>I enjoy photography, hiking and spending time in nature.</p>
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Photo image={hikeOne} caption="On a snow-covered ridge." />
          <Photo image={hikeTwo} caption="Evergreens along the trail." />
        </div>
        <h3>Photography</h3>
        <Album entries={gallery.photography} />
        <h3>Reading</h3>
        <p>My shelves lean towards psychology and literature. Albert Camus is a writer I keep returning to.</p>
        <h3>Debate</h3>
        <p>At IIIT Hyderabad I led weekly debate sessions and competed alongside the people I helped train.</p>
        <Album entries={gallery.debate} />
      </section>
      <Link href="/resume/" className="story-link">View my CV →</Link>
    </main>
  )
}
