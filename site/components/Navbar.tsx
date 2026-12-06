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
    <header className="border-b border-line">
      <div className="container flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
        <Link href="/" className="focus-ring font-serif text-2xl">Raagav Ramakrishnan</Link>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-5 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={(current + "/").startsWith(href) ? "location" : undefined}
              className="tap focus-ring text-muted hover:text-ink aria-[current]:text-ink aria-[current]:underline">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
