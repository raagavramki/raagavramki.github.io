"use client"

/**
 * A shelf of the books I have read, in CSS 3D: spines turn into covers as the shelf moves,
 * and the centred book rises and swings open when selected. Adapted from Cue's
 * "3D Book Carousel Reading Mode" (cue074, via 21st.dev). Changes from the original: the
 * shelf only takes horizontal input (drag, horizontal swipe or wheel, arrow keys), so the
 * page still scrolls; the animation loop stops when the shelf is at rest; reduced motion
 * moves without animating; it uses the site's tokens and type.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"

import type { ShelfBook } from "@/lib/data/books"

const OPEN_W = 190
const GAP = 56
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

export default function BookShelf({ books, initial = 0 }: { books: ShelfBook[]; initial?: number }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const wrapperRefs = useRef<Array<HTMLDivElement | null>>([])
  const progressRef = useRef<HTMLDivElement>(null)
  const raf = useRef<number | null>(null)
  const [active, setActive] = useState(initial)
  const [reading, setReading] = useState(false)
  const s = useRef({
    target: initial,
    current: initial,
    opened: -1,
    openness: books.map(() => 0),
    dragging: false,
    moved: false,
    startX: 0,
    startTarget: initial,
    shown: initial,
    still: false,
  })

  const heights = books.map((b) => Math.round(OPEN_W * b.ratio))

  const step = useCallback(() => {
    const st = s.current
    const k = st.still ? 1 : 0.1
    st.current += (st.target - st.current) * k
    if (Math.abs(st.target - st.current) < 0.0005) st.current = st.target

    const widthAt = (i: number) => {
      const eo = ease(Math.max(0, 1 - Math.abs(i - st.current)))
      return books[i].spine + eo * (OPEN_W - books[i].spine)
    }
    const left: number[] = []
    let x0 = 0
    for (let i = 0; i < books.length; i++) {
      left[i] = x0
      x0 += widthAt(i) + GAP
    }
    const center = (i: number) => left[i] + widthAt(i) / 2
    const a = Math.floor(st.current)
    const b = Math.min(a + 1, books.length - 1)
    const f = st.current - a
    const camera = center(a) * (1 - f) + center(b) * f

    let settled = st.current === st.target
    wrapperRefs.current.forEach((el, i) => {
      if (!el) return
      const d = i - st.current
      const eo = ease(Math.max(0, 1 - Math.abs(d)))
      const sw = books[i].spine
      const goal = st.opened === i ? 1 : 0
      st.openness[i] += (goal - st.openness[i]) * (st.still ? 1 : 0.08)
      if (Math.abs(goal - st.openness[i]) < 0.001) st.openness[i] = goal
      else settled = false
      const o = st.openness[i]
      const rise = ease(Math.min(1, o * 2))
      const swing = ease(Math.max(0, (o - 0.5) * 2))

      const x = left[i] - camera + (1 - eo) * (sw / 2) + swing * (OPEN_W / 2)
      const y = rise * -30
      const z = eo * 50 + rise * 70
      el.style.zIndex = String(Math.round(100 - Math.abs(d) * 10))
      el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${1 + eo * 0.04})`
      const inner = el.firstElementChild as HTMLElement | null
      if (inner) inner.style.transform = `rotateY(${(1 - eo) * 90}deg)`
      const hinge = el.querySelector<HTMLElement>(".shelf-hinge")
      if (hinge) hinge.style.transform = `translateZ(${sw / 2}px) rotateY(${swing * -150}deg)`
      const spine = el.querySelector<HTMLElement>(".shelf-spine")
      if (spine) spine.style.filter = `brightness(${0.7 + eo * 0.3})`
    })

    const idx = Math.max(0, Math.min(books.length - 1, Math.round(st.current)))
    if (idx !== st.shown) {
      st.shown = idx
      setActive(idx)
    }
    if (progressRef.current) progressRef.current.style.transform = `scaleX(${books.length > 1 ? st.current / (books.length - 1) : 1})`

    raf.current = settled ? null : requestAnimationFrame(step)
  }, [books])

  const kick = useCallback(() => {
    if (raf.current == null) raf.current = requestAnimationFrame(step)
  }, [step])

  const clamp = (v: number) => Math.max(0, Math.min(books.length - 1, v))
  const moveTo = useCallback(
    (v: number) => {
      const st = s.current
      if (st.opened !== -1) return
      st.target = clamp(v)
      kick()
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [kick, books.length]
  )

  useEffect(() => {
    const st = s.current
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    st.still = mq.matches
    const onMq = () => { st.still = mq.matches }
    mq.addEventListener("change", onMq)
    kick()

    const el = stageRef.current
    if (!el) return
    el.dataset.ready = ""
    // Horizontal wheel or trackpad swipes move the shelf; vertical scrolling stays with the page.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || st.opened !== -1) return
      e.preventDefault()
      st.target = clamp(st.target + e.deltaX * 0.01)
      kick()
    }
    const down = (x: number) => {
      if (st.opened !== -1) return
      st.dragging = true
      st.moved = false
      st.startX = x
      st.startTarget = st.target
    }
    const move = (x: number) => {
      if (!st.dragging) return
      if (Math.abs(x - st.startX) > 6) st.moved = true
      st.target = clamp(st.startTarget - (x - st.startX) * 0.012)
      kick()
    }
    const up = () => {
      if (!st.dragging) return
      st.dragging = false
      st.target = Math.round(st.target)
      kick()
    }
    const onPointerDown = (e: PointerEvent) => down(e.clientX)
    const onPointerMove = (e: PointerEvent) => move(e.clientX)
    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    return () => {
      mq.removeEventListener("change", onMq)
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
      if (raf.current != null) cancelAnimationFrame(raf.current)
      raf.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kick])

  const toggleOpen = (i: number) => {
    const st = s.current
    st.opened = st.opened === i ? -1 : i
    setReading(st.opened !== -1)
    kick()
  }

  const onBookClick = (i: number) => {
    const st = s.current
    if (st.moved) return
    if (Math.round(st.current) === i) toggleOpen(i)
    else moveTo(i)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const st = s.current
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault()
      moveTo(Math.round(st.target) + (e.key === "ArrowRight" ? 1 : -1))
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault()
      moveTo(e.key === "Home" ? 0 : books.length - 1)
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      toggleOpen(Math.round(st.current))
    } else if (e.key === "Escape" && st.opened !== -1) {
      toggleOpen(st.opened)
    }
  }

  const current = books[active]

  return (
    <div className="shelf">
      <div
        ref={stageRef}
        className="shelf-stage focus-ring"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Bookshelf. Use the left and right arrow keys to browse, and Enter to open a book."
        onKeyDown={onKeyDown}
      >
        <div className="shelf-track">
          {books.map((b, i) => {
            const h = heights[i]
            return (
              <div
                key={b.slug}
                ref={(el) => { wrapperRefs.current[i] = el }}
                className="shelf-book"
                onClick={() => onBookClick(i)}
                aria-hidden="true"
              >
                <div className="shelf-body" style={{ height: h }}>
                  <div className="shelf-face shelf-hinge" style={{ transform: `translateZ(${b.spine / 2}px)` }}>
                    <div className="shelf-face shelf-front" style={{ background: b.color }}>
                      {b.cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={b.cover} alt="" width={OPEN_W} height={h} loading="lazy" draggable={false} />
                      ) : (
                        <span className="shelf-type" style={{ color: b.text }}>
                          <span>{b.title}</span>
                          <span className="shelf-type-author">{b.author}</span>
                        </span>
                      )}
                    </div>
                    <div className="shelf-face shelf-inside" style={{ background: b.color }} />
                  </div>
                  <div className="shelf-face shelf-page" style={{ transform: `translateZ(${b.spine / 2 - 1}px)` }}>
                    <p className="shelf-page-title">{b.title}</p>
                    <p className="shelf-page-author">{b.author}</p>
                  </div>
                  <div className="shelf-face shelf-back" style={{ background: b.color, transform: `rotateY(180deg) translateZ(${b.spine / 2}px)` }} />
                  <div className="shelf-face shelf-spine" style={{ width: b.spine, left: -b.spine / 2, background: b.color }}>
                    <span style={{ color: b.text }}>{b.title.split(":")[0]}</span>
                  </div>
                  <div className="shelf-face shelf-edge shelf-edge-side" style={{ width: b.spine, left: OPEN_W - b.spine / 2 }} />
                  <div className="shelf-face shelf-edge shelf-edge-top" style={{ height: b.spine, top: -b.spine / 2 }} />
                </div>
              </div>
            )
          })}
        </div>
        <button type="button" className={`shelf-close focus-ring${reading ? " is-visible" : ""}`} onClick={() => toggleOpen(s.current.opened)} aria-label="Close the book" tabIndex={reading ? 0 : -1}>
          <span aria-hidden="true" />
        </button>
      </div>

      <div className="shelf-caption" aria-live="polite">
        <p className="shelf-caption-title">{current.title}</p>
        <p className="shelf-caption-author">{current.author}</p>
      </div>
      <div className="shelf-progress" aria-hidden="true"><div ref={progressRef} /></div>
    </div>
  )
}
