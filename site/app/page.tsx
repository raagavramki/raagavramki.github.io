import Link from "next/link"
import Photo from "@/components/Photo"
import LandingContact from "@/components/LandingContact"

const presenting = { src: "/photos/presenting.webp", width: 1182, height: 665 }

export default function HomePage() {
  return (
    <main id="main" className="container pb-14">
      <section className="cover">
        <div className="cover-copy">
          <p className="label">Human–computer interaction &amp; machine learning</p>
          <h1>Raagav<br /><em>Ramakrishnan</em></h1>
          <p className="cover-intro">I study how people fit technology into their lives, and build systems around what I learn.</p>
          <Link className="cover-link" href="/about/">About me <span aria-hidden="true">↗</span></Link>
        </div>
        <iframe className="field-cards" title="Interactive field cards by Hairline" src="/hairline/index.html" />
      </section>
      <section aria-labelledby="work-title" className="work-index">
        <h2 id="work-title">Selected work</h2>
        <article className="feature-story">
          <Photo image={presenting} caption="Discussing our findings at CHI 2026, Barcelona." />
          <div>
            <p className="label">Field research · IIIT Hyderabad</p>
            <h3>When the tracker goes quiet</h3>
            <p>In urban India, a watch might count steps while a notebook holds the workout. We followed the people making those systems work.</p>
            <Link className="story-link" href="/research/adaptive-fitness-tracking/">Read the fitness study →</Link>
          </div>
        </article>
        <div className="paired-stories">
          <Link href="/work/#synarchy"><span className="label">Synarchy Consulting · Research report</span><h3>What does AI change about earning a living?</h3><p>Tracing the evidence on AI and work across 54 African countries.</p><span className="story-link">Read about the report →</span></Link>
          <Link href="/projects/glioma-mri-pipeline/"><span className="label">Cloud Ambassadors · Hitbase</span><h3>From a brain scan to a reviewable overlay</h3><p>Training a segmentation model and building the viewer to inspect its predictions.</p><span className="story-link">Explore the MRI prototype →</span></Link>
        </div>
      </section>
      <section className="current-note">
        <h2>What I’m working towards</h2>
        <div><p>I’m interviewing dating-app users about how they choose to present themselves. I want to build and evaluate AI systems with the people whose relationships and decisions they affect.</p>
        <Link className="story-link" href="/research/#current">Current research →</Link></div>
      </section>
      <LandingContact />
    </main>
  )
}
