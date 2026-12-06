import Link from "next/link"

export const metadata = { title: "Professional Work", alternates: { canonical: "/work/" } }

export default function WorkPage() {
  return (
    <main id="main" className="container max-w-4xl py-16">
      <h1 className="mb-10">Professional Work</h1>
      <section id="synarchy" className="folio-section">
        <p className="label">Research intern · May 2025–present</p>
        <h2>Synarchy Consulting</h2>
        <h3>Young Africans and the AI Landscape</h3>
        <p>Does access to AI translate into reliable income? For this report with the Mastercard Foundation, I brought together more than 100 indicators from over 50 sources across 54 countries. Our partners conducted the fieldwork. I helped identify gaps in the evidence and co-wrote two sections about unequal access and what we can say about earnings.</p>
        <a className="story-link" href="https://www.synarchygroup.com/hub/publications/young-africans-and-the-ai-landscape#divides">Read the report ↗</a>
        <p>I also researched compute capacity and technical training for AISCA, and assessed how traditional businesses could use AI for the Dubai Chamber of Digital Economy.</p>
      </section>
      <section id="cloud-ambassadors" className="folio-section">
        <p className="label">ML research engineer · December 2024–June 2026</p>
        <h2>Cloud Ambassadors</h2>
        <h3>Hitbase, our internal research initiative</h3>
        <p>I trained a model to segment tumours in brain MRI scans and built a viewer to inspect its predictions alongside the source images. Bringing scans, masks and overlays together took the project beyond model training. The work ended at a research prototype as the next stage required a clinical partner.</p>
        <Link className="story-link" href="/projects/glioma-mri-pipeline/">Explore the MRI case study →</Link>
        <h3>Client engineering</h3>
        <p>For a dynamic pricing system, I automated training and inference on Kubeflow and implemented the error threshold and human approval step for promoting a retrained model. I also built audio and subtitle processing components for regional-language dubbing.</p>
      </section>
    </main>
  )
}
