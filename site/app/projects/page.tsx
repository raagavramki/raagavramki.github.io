import ProjectsBrowser from "@/components/ProjectsBrowser"
import Reveal from "@/components/Reveal"
import { archiveProjects, projectFilters, projectGroups, publicEngineering } from "@/lib/content"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta({
  path: "/projects/",
  title: "Course projects",
  description: "Coursework from IIIT Hyderabad in language models, computer vision and hardware, with case studies and code.",
  card: "projects",
})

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
