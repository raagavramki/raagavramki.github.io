import type { Metadata } from "next"
import Link from "next/link"

import ExtLink from "@/components/ExtLink"
import PublicationEntry from "@/components/PublicationEntry"
import Reveal from "@/components/Reveal"
import { profile, publications } from "@/lib/content"
import { cvEducation, cvLeadership, cvProjects, cvResearch, cvSkills, cvWork, type CvEntry } from "@/lib/data/cv"

export const metadata: Metadata = {
  title: "CV",
  alternates: { canonical: "/resume/" },
  description:
    "Raagav Ramakrishnan's CV: education, HCI research, publications, ML engineering experience, projects and skills.",
}

const sections = [
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Work" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
]

const linkClass = "tap link-underline focus-ring text-sm text-ink"

function SmartLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <ExtLink href={href} className={className}>{children}</ExtLink>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="ml-5 list-outside list-disc space-y-1.5 text-sm leading-relaxed text-muted">
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  )
}

function Entry({ e }: { e: CvEntry }) {
  return (
    <article className="cv-entry">
      <div className="cv-head">
        <div>
          <h3 className="font-sans text-lg font-semibold tracking-normal text-ink">{e.title}</h3>
          <p className="text-muted">{e.org}</p>
          {e.note && <p className="text-sm italic text-muted">{e.note}</p>}
        </div>
        <div className="cv-when">
          <p>{e.time}</p>
          {e.place && <p>{e.place}</p>}
        </div>
      </div>
      <div className="space-y-4">
        {e.blocks.map((b, i) => (
          <div key={b.heading ?? i}>
            {b.heading && (
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm font-medium text-ink">{b.heading}</p>
                {b.time && <p className="cv-when-inline">{b.time}</p>}
              </div>
            )}
            <Bullets items={b.bullets} />
          </div>
        ))}
      </div>
      {e.links && (
        <div className="mt-2 flex flex-wrap gap-x-5">
          {e.links.map((l) => (
            <SmartLink key={l.href} href={l.href} className={linkClass}>{l.label}</SmartLink>
          ))}
        </div>
      )}
    </article>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="cv-section">
      <Reveal>
        <h2 className="mb-6 text-2xl font-serif">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <main id="main" className="container max-w-4xl pb-20">
      <section className="pt-12 md:pt-16">
        <h1 className="text-4xl font-serif tracking-tight md:text-5xl">{profile.name}</h1>
        <p className="lead mt-5 max-w-2xl">
          HCI researcher and ML engineer. B.Tech, IIIT Hyderabad, 2026.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={profile.cvUrl} download="Raagav_Ramakrishnan_CV.pdf" className="btn btn-primary">
            Download CV (PDF)
          </a>
          <a href={`mailto:${profile.email}`} className={linkClass}>Email</a>
          <ExtLink href={profile.linkedin} className={linkClass}>LinkedIn</ExtLink>
          <ExtLink href={profile.github} className={linkClass}>GitHub</ExtLink>
        </div>
        <p className="mt-3 text-sm text-muted">{profile.location}</p>
        <nav aria-label="CV sections" className="mt-8 border-t border-line pt-4">
          <ul className="flex flex-wrap gap-x-6">
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={`#${s.id}`} className="tap link-underline focus-ring text-sm text-muted hover:text-ink">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <Section id="education" title="Education">
        <article className="cv-entry">
          <div className="cv-head">
            <div>
              <h3 className="font-sans text-lg font-semibold tracking-normal text-ink">{cvEducation.institution}</h3>
              <p className="text-muted">{cvEducation.degree}</p>
            </div>
            <div className="cv-when">
              <p>{cvEducation.time}</p>
              <p>{cvEducation.place}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted">
            <span className="text-ink">Relevant coursework:</span> {cvEducation.coursework}
          </p>
        </article>
      </Section>

      <Section id="research" title="Research experience">
        {cvResearch.map((e) => <Entry key={e.title} e={e} />)}
      </Section>

      <Section id="experience" title="Work experience">
        <div className="space-y-10">
          {cvWork.map((e) => <Entry key={e.org} e={e} />)}
        </div>
      </Section>

      <Section id="publications" title="Publications">
        <div className="space-y-8">
          {publications.map((p) => (
            <PublicationEntry key={p.id} pub={p} />
          ))}
        </div>
      </Section>

      <Section id="projects" title="Academic projects">
        <div className="space-y-7">
          {cvProjects.map((p) => (
            <article key={p.title}>
              <div className="mb-1.5 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="font-sans text-base font-semibold tracking-normal text-ink">
                  <SmartLink href={p.href} className="link-underline focus-ring">{p.title}</SmartLink>
                  <span className="font-normal text-muted"> | {p.stack}</span>
                </h3>
                <p className="cv-when-inline">{p.time}</p>
              </div>
              <Bullets items={p.bullets} />
            </article>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/projects/" className={linkClass}>Browse all projects</Link>
        </p>
      </Section>

      <Section id="leadership" title="Leadership and professional activities">
        <div className="space-y-8">
          {cvLeadership.map((e) => <Entry key={e.title} e={e} />)}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="divide-y divide-line border-y border-line">
          {cvSkills.map((g) => (
            <div key={g.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="text-sm font-medium text-ink">{g.label}</dt>
              <dd className="text-sm leading-relaxed text-muted">{g.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <a href={profile.cvUrl} download="Raagav_Ramakrishnan_CV.pdf" className="btn btn-primary">
          Download CV (PDF)
        </a>
        <Link href="/contact/" className={linkClass}>Get in touch</Link>
      </div>
    </main>
  )
}
