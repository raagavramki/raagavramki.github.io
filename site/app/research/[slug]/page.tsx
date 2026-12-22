import type { Metadata } from "next"
import { notFound } from "next/navigation"

import CaseStudyLayout from "@/components/CaseStudyLayout"
import { publicResearch } from "@/lib/content"
import { getPublication } from "@/lib/data/publications"
import { citationTags, pageMeta } from "@/lib/seo"

export const dynamicParams = false

export function generateStaticParams() {
  return publicResearch().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const study = publicResearch().find((c) => c.slug === slug)
  if (!study) return {}
  const pub = study.publicationId ? getPublication(study.publicationId) : undefined
  return {
    ...pageMeta({
      path: `/research/${slug}/`,
      title: study.title,
      description: study.seoDescription,
      card: slug === "adaptive-fitness-tracking" ? "fitness" : "research",
      type: "article",
    }),
    ...(pub && { other: citationTags(pub) }),
  }
}

export default async function ResearchCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = publicResearch().find((c) => c.slug === slug)
  if (!study) notFound()
  return <CaseStudyLayout study={study} />
}
