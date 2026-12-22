import Link from "next/link"
import Photo from "@/components/Photo"
import LandingContact from "@/components/LandingContact"

const presenting = { src: "/images/presenting.webp", width: 1182, height: 665 }

export default function HomePage() {
  return (
    <main id="main" className="container pb-14">
      <section className="cover">
        <h1>Raagav<br /><em>Ramakrishnan</em></h1>
        <div className="cover-copy">
          <p className="cover-intro">I pair HCI fieldwork with ML engineering: understand how people use technology, then build for it.</p>
          <Link className="cover-link" href="/about/">About me</Link>
        </div>
      </section>
      <section aria-labelledby="work-title" className="work-index">
        <h2 id="work-title">Selected work</h2>
        <article className="feature-story">
          <Photo image={presenting} caption="Discussing our findings at CHI EA 2026, Barcelona." />
          <div>
            <h3>When the tracker goes quiet</h3>
            <p>In our CHI EA 2026 study, a watch might count steps while a notebook holds the workout. We followed the young adults in urban India making those systems work.</p>
            <Link className="story-link" href="/research/adaptive-fitness-tracking/">Read the fitness study</Link>
          </div>
        </article>
        <div className="paired-stories">
          <Link href="/work/synarchy/"><h3>What does AI change about earning a living?</h3><p>For a Synarchy Consulting report, tracing what the evidence says about AI use, work and earnings across 54 African countries.</p><span className="story-link">Read the summary</span></Link>
          <Link href="/projects/glioma-mri-pipeline/"><h3>From a brain scan to a reviewable overlay</h3><p>At Cloud Ambassadors, training a tumor segmentation model and building a viewer for checking its segmentations.</p><span className="story-link">Explore the MRI case study</span></Link>
        </div>
      </section>
      <section className="current-note">
        <h2>What I’m working towards</h2>
        <div><p>I finished my degree at IIIT Hyderabad this December, and my research continues: the fitness follow-up and a study of how dating-app users present themselves. I want to build and evaluate AI systems with the people whose relationships and decisions they affect.</p>
        <Link className="story-link" href="/research/#current">Current research</Link></div>
      </section>
      <LandingContact />
    </main>
  )
}
