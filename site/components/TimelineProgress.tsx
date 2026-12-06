"use client"

import { useEffect, useRef, type ReactNode } from "react"

/** The fitness timeline. Its green line fills as the reader scrolls through the stages
 *  (adapted from ibrandify's scroll-animated timeline on 21st.dev). Without scripting, or
 *  with reduced motion, the line is drawn in full. */
export default function TimelineProgress({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height))
      el.style.setProperty("--progress", p.toFixed(3))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className="research-timeline">{children}</div>
}
