import type { Metadata } from "next"

import ProjectsBrowser from "@/components/ProjectsBrowser"
import Reveal from "@/components/Reveal"
import { archiveProjects, projectFilters, projectGroups, publicEngineering } from "@/lib/content"

export const metadata: Metadata = {
  title: "Course projects",
  alternates: { canonical: "/projects/" },
  description:
    "Engineering and machine learning work: retrieval-augmented agents, multilingual language models, computer vision and hardware systems, with detailed case studies.",
}

export default function ProjectsPage() {
  const publishedSlugs = publicEngineering().map((c) => c.slug)

  return (
    <main id="main">
      <section className="section-hero">
        <div className="container">
          <Reveal>
            <h1 className="mb-6">Course projects</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-12 max-w-2xl text-muted">
              Selected coursework from IIIT Hyderabad in language models, computer vision and hardware. Explore the write-ups or open the code for each experiment.
            </p>
          </Reveal>
          <ProjectsBrowser
            projects={archiveProjects}
            filters={projectFilters}
            groups={projectGroups}
            publishedSlugs={publishedSlugs}
          />
        </div>
      </section>
    </main>
  )
}
