export * from "./data/types"
export * from "./data/publications"
export * from "./data/visibility"
export { researchCaseStudies } from "./data/research"
export { engineeringCaseStudies, archiveProjects } from "./data/engineering"

import { engineeringCaseStudies } from "./data/engineering"
import { researchCaseStudies } from "./data/research"
import { getVisible } from "./data/visibility"
import type { ProjectCategory, ProjectFilter } from "./data/types"

export const profile = {
  name: "Raagav Ramakrishnan",
  roles: ["HCI and human–AI interaction researcher", "ML engineer"],
  location: "Hyderabad, India / Dubai, UAE",
  email: "raagavramki2004@gmail.com",
  github: "https://github.com/raagavramki",
  linkedin: "https://www.linkedin.com/in/raagav-ramakrishnan-3905511b2",
  /** Single canonical CV. /assets/resume.pdf is a byte-identical legacy copy. */
  cvUrl: "/resume.pdf",
}

export const contactCopy = {
  heading: "Get in touch",
  subheading: "I am open to research collaborations and engineering roles.",
}

export const publicResearch = () => getVisible(researchCaseStudies)
export const publicEngineering = () => getVisible(engineeringCaseStudies)
export const projectFilters: { key: ProjectFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "vision", label: "Computer vision" },
  { key: "nlp", label: "Language models & agents" },
  { key: "ml", label: "ML foundations" },
  { key: "systems", label: "Hardware & signals" },
]

/** Display order and framing for the projects page. */
export const projectGroups: { key: ProjectCategory; title: string; blurb: string }[] = [
  { key: "vision", title: "Computer vision", blurb: "Vision transformers and fully convolutional networks for image segmentation." },
  { key: "nlp", title: "Language models & agents", blurb: "Retrieval-augmented agents and multilingual language models." },
  { key: "ml", title: "ML foundations", blurb: "Models built from scratch to understand how they learn." },
  { key: "systems", title: "Hardware & signals", blurb: "Processors, chip design and communication systems." },
]
