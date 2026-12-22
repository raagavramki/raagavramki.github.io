import Link from "next/link"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  path: "/work/",
  title: "Professional work",
  description: "Research on AI and earnings in Africa at Synarchy Consulting, and brain MRI segmentation at Cloud Ambassadors.",
  card: "work",
})

export default function WorkPage() {
  return (
    <main id="main" className="container max-w-4xl py-16">
      <h1 className="mb-10">Professional work</h1>
      <section id="synarchy" className="folio-section">
        <h2>Synarchy Consulting</h2>
        <p className="text-sm text-muted">Research intern, May 2025 to present</p>
        <h3>Young Africans and the AI landscape</h3>
        <p>Does AI use translate into better work and earnings for young Africans? For this report with the Mastercard Foundation, I assembled and normalized more than 100 indicators from over 50 sources across 54 countries. Partners conducted the fieldwork. I co-wrote two sections, on what the evidence says about earnings and on how AI risks deepening existing divides.</p>
        <Link className="story-link" href="/work/synarchy/">See my part and two figures from the report</Link>
        <p>I also researched compute capacity and technical training for AISCA, and assessed how traditional businesses could use AI for the Dubai Chamber of Digital Economy.</p>
      </section>
      <section id="cloud-ambassadors" className="folio-section">
        <h2>Cloud Ambassadors</h2>
        <p className="text-sm text-muted">ML research engineer, December 2024 to June 2026</p>
        <h3>Hitbase, an internal research project</h3>
        <p>I trained a model to segment tumors in brain MRI scans and built a viewer to inspect its predictions alongside the source images. Getting scans, masks and overlays to agree took as much work as the model. The project ended at a research prototype because the next stage needed a clinical partner.</p>
        <iframe className="mri-frame" title="Line drawing of a stack of MRI slices with a tumor region highlighted on the middle slices" src="/hairline/mri/" loading="lazy" />
        <h3>Client engineering</h3>
        <p>For a dynamic-pricing system on Google Cloud, I automated training and inference of an XGBoost model on Kubeflow and implemented the error threshold and human approval step for promoting a retrained model. I also built audio and subtitle processing components for regional-language dubbing.</p>
      </section>
    </main>
  )
}
