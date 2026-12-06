import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

/** A link that leaves the site: opens in a new tab and carries a small, separate arrow icon.
 *  The icon is kept on the same line as the last word, so it never wraps on its own. */
export default function ExtLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  const icon = <ArrowUpRight aria-hidden="true" className="ext-icon" />
  let body: ReactNode = <>{children}{icon}</>
  if (typeof children === "string") {
    const i = children.trimEnd().lastIndexOf(" ")
    const head = i >= 0 ? children.slice(0, i + 1) : ""
    const last = i >= 0 ? children.slice(i + 1) : children
    body = <>{head}<span className="whitespace-nowrap">{last}{icon}</span></>
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {/* One wrapper, so a flex-styled link keeps the space before the last word. */}
      <span>{body}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
