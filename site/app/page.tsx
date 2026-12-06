import Link from "next/link"
import Photo from "@/components/Photo"

const presenting = { src: "/photos/presenting.webp", width: 1182, height: 665 }

const stories = [
  ["HCI research", "How young adults track fitness in urban India", "/research/adaptive-fitness-tracking/", "CHI EA 2026"],
  ["Synarchy Consulting", "Young Africans and the AI landscape", "/work/#synarchy", "Research report"],
  ["Cloud Ambassadors · Hitbase", "From a brain MRI to a segmentation overlay", "/projects/glioma-mri-pipeline/", "Research prototype"],
]

export default function HomePage() {
  return (
    <main id="main" className="container pb-20">
      <section className="grid items-center gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <h1>Raagav Ramakrishnan</h1>
          <p className="lead mt-6 max-w-xl">I study how people fit technology into their lives. At IIIT Hyderabad, I’ve been following the ways people use apps, notebooks and one another to make sense of their fitness.</p>
          <Link className="story-link" href="/research/">Explore my research →</Link>
        </div>
        <Photo image={presenting} caption="Presenting our fitness self-tracking research at CHI 2026 in Barcelona." priority />
      </section>
      <section>
        <h2 className="mb-6">Selected work</h2>
        {stories.map(([context, title, href, format]) => (
          <Link key={href} href={href} className="folio-row group">
            <span className="label">{context}</span>
            <span className="font-serif text-2xl group-hover:underline">{title}</span>
            <span className="text-sm text-muted">{format} ↗</span>
          </Link>
        ))}
      </section>
      <section className="max-w-2xl pt-16">
        <h2>What I’m working towards</h2>
        <p className="mt-4">I’m interviewing dating-app users about how they choose to present themselves. I want to build and evaluate AI systems with the people whose relationships and decisions they affect.</p>
        <Link className="story-link" href="/research/#current">Current research →</Link>
      </section>
    </main>
  )
}
