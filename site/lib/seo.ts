import type { Metadata } from "next"
import type { Publication } from "./data/types"

export const SITE_URL = "https://raagavramki.github.io"
const NAME = "Raagav Ramakrishnan"

/** Link preview cards in public/share (1200 × 630). */
const cards = {
  home: "Raagav Ramakrishnan, HCI research and ML systems",
  research: "HCI research by Raagav Ramakrishnan",
  fitness: "Everyday HCI of Adaptive Fitness, a CHI EA 2026 paper",
  work: "Professional work by Raagav Ramakrishnan",
  projects: "Course projects by Raagav Ramakrishnan",
}

type Page = {
  path: string
  title: string
  description: string
  card?: keyof typeof cards
  type?: "website" | "article"
}

/** Title, description, canonical URL and link preview for one page. */
export function pageMeta({ path, title, description, card = "home", type = "website" }: Page): Metadata {
  const images = [{ url: `/share/${card}.png`, width: 1200, height: 630, alt: cards[card] }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type, url: path, locale: "en_US", siteName: NAME, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

/** Highwire citation tags, read by Google Scholar and reference managers. */
export function citationTags(pub: Publication): NonNullable<Metadata["other"]> {
  const [first, last] = pub.pages?.split("–") ?? []
  return {
    citation_title: pub.title,
    citation_author: pub.authors,
    citation_publication_date: String(pub.year),
    citation_conference_title: pub.venue,
    ...(pub.publisher && { citation_publisher: pub.publisher }),
    ...(first && { citation_firstpage: first }),
    ...(last && { citation_lastpage: last }),
    ...(pub.doi && { citation_doi: pub.doi.replace("https://doi.org/", "") }),
    ...(pub.openAccessUrl && { citation_pdf_url: SITE_URL + pub.openAccessUrl }),
  }
}
