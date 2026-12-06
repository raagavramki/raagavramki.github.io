import { profile } from "@/lib/content"
import ExtLink from "@/components/ExtLink"

// Static year - updated at build time, avoids hydration mismatch
const CURRENT_YEAR = 2026

export default function Footer() {
  return (
    <footer className="border-t border-line bg-card py-10">
      <div className="container">
        <div className="flex flex-col items-center gap-4 text-center">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 text-sm">
            <li>
              <ExtLink href={profile.github} className="tap focus-ring text-muted hover:text-ink">
                GitHub
              </ExtLink>
            </li>
            <li>
              <ExtLink href={profile.linkedin} className="tap focus-ring text-muted hover:text-ink">
                LinkedIn
              </ExtLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="tap focus-ring text-muted hover:text-ink">
                Email
              </a>
            </li>
          </ul>
          <p className="text-xs text-muted">© {CURRENT_YEAR} Raagav Ramakrishnan</p>
        </div>
      </div>
    </footer>
  )
}
