import type { ArtifactLink } from "@/lib/data/types"
import ExtLink from "@/components/ExtLink"

export default function ArtifactLinks({ links }: { links: ArtifactLink[] }) {
  if (links.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.href}>
          <ExtLink href={l.href} className="btn btn-outline focus-ring">
            {l.label}
          </ExtLink>
        </li>
      ))}
    </ul>
  )
}
