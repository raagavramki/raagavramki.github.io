import Photo from "./Photo"
import Link from "next/link"

import ExtLink from "./ExtLink"

import type { ArchiveProject } from "@/lib/data/types"

export default function ProjectCard({
  project,
  hasCaseStudy = false,
}: {
  project: ArchiveProject
  /** True only when the linked case study is actually published in this build. */
  hasCaseStudy?: boolean
}) {
  const internal = hasCaseStudy && project.slug ? `/projects/${project.slug}/` : null

  return (
    <article className="card card-lift group relative flex flex-col p-5 focus-within:ring-2 focus-within:ring-accent">
      {project.figure && <div className="project-figure"><Photo image={project.figure} caption={project.figure.caption} /></div>}
      <p className="text-sm text-muted">
        {project.meta}
        {internal ? <span className="ml-2 font-medium text-ink">Case study</span> : null}
      </p>
      <h3 className="mt-2 text-xl leading-snug text-ink">
        {internal ? (
          <Link href={internal} className="focus-ring hover:underline">
            {project.title}
          </Link>
        ) : project.href ? (
          <ExtLink href={project.href} className="focus-ring hover:underline">
            {project.title}
          </ExtLink>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.desc}</p>
      <p className="mt-3 text-sm text-muted">{project.tags.join(", ")}</p>
      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 pt-4 text-sm">
        {internal ? (
          <Link href={internal} className="tap font-medium text-ink">
            Read case study
          </Link>
        ) : null}
        {project.href ? (
          <ExtLink href={project.href} className="tap focus-ring text-muted transition-colors hover:text-ink">
            GitHub
          </ExtLink>
        ) : null}
      </div>
    </article>
  )
}
