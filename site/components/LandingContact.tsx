"use client"

import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { contactCopy, profile } from "@/lib/content"
import ExtLink from "@/components/ExtLink"

const Dithering = lazy(() => import("@paper-design/shaders-react").then((m) => ({ default: m.Dithering })))

export default function LandingContact({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2"
  const ref = useRef<HTMLElement>(null)
  const [animate, setAnimate] = useState(false)
  const [hover, setHover] = useState(false)
  const [status, setStatus] = useState("")

  // Run the shader only while the block is on screen and motion is allowed.
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    const update = () => setAnimate(visible && !motion.matches)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    if (ref.current) observer.observe(ref.current)
    motion.addEventListener("change", update)
    return () => { observer.disconnect(); motion.removeEventListener("change", update) }
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus("Email copied.")
    } catch {
      setStatus("Select the email address to copy it.")
    }
  }

  return (
    <section ref={ref} className="contact-plate" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {animate && (
        <Suspense fallback={null}>
          <Dithering aria-hidden="true" colorBack="#00000000" colorFront="#9caa88" shape="warp" type="4x4" speed={hover ? 0.5 : 0.15} className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
        </Suspense>
      )}
      <div className="relative">
        <Heading>{contactCopy.heading}</Heading>
        <p className="mt-3">{contactCopy.subheading}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a className="tap underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="copy-action focus-ring" onClick={copy}>Copy email</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">{status}</p>
        {page && (
          <ul className="mt-4 flex flex-wrap gap-x-6 text-sm">
            <li><ExtLink className="tap underline underline-offset-4" href={profile.github}>GitHub</ExtLink></li>
            <li><ExtLink className="tap underline underline-offset-4" href={profile.linkedin}>LinkedIn</ExtLink></li>
          </ul>
        )}
      </div>
    </section>
  )
}
