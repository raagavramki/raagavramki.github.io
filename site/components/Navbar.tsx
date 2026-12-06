"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  ["/research/", "HCI Research"],
  ["/work/", "Professional Work"],
  ["/projects/", "Course Projects"],
  ["/about/", "About"],
  ["/resume/", "CV"],
]

export default function Navbar() {
  const path = usePathname()
  const current = path.includes("/glioma-mri-pipeline") ? "/work/" : path
  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <Link href="/" className="focus-ring wordmark"><span className="monogram" aria-hidden="true">rr.</span>Raagav Ramakrishnan</Link>
        <nav aria-label="Primary" className="nav-rail">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={(current + "/").startsWith(href) ? "location" : undefined}
              className="focus-ring">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
