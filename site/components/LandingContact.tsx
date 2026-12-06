"use client"

import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { profile } from "@/lib/content"

const Dithering = lazy(() => import("@paper-design/shaders-react").then(mod => ({ default: mod.Dithering })))

export default function LandingContact() {
  const ref = useRef<HTMLElement>(null)
  const [animate, setAnimate] = useState(false)
  const [hover, setHover] = useState(false)
  const [status, setStatus] = useState("")
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    function update() { setAnimate(visible && !motion.matches) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    if (ref.current) observer.observe(ref.current)
    motion.addEventListener("change", update)
    return () => { observer.disconnect(); motion.removeEventListener("change", update) }
  }, [])

  async function copy() {
    try { await navigator.clipboard.writeText(profile.email); setStatus("Email copied.") }
    catch { setStatus("Select the email address to copy it.") }
  }
  return (
    <section ref={ref} className="contact-plate" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {animate && <Suspense fallback={null}><Dithering aria-hidden="true" colorBack="#00000000" colorFront="#9caa88" shape="warp" type="4x4" speed={hover ? 0.5 : 0.15} className="pointer-events-none absolute inset-0 h-full w-full opacity-25" /></Suspense>}
      <div className="relative">
        <h2>Get in touch.</h2>
        <p className="mt-3">For research collaborations, engineering roles and talks.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="copy-action" onClick={copy}>Copy email</button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">{status}</p>
      </div>
    </section>
  )
}
