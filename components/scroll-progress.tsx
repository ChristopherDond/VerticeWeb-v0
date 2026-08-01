"use client"

import { useEffect, useRef } from "react"

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const width = docHeight > 0 ? (sy / docHeight) * 100 : 0
      if (barRef.current) barRef.current.style.width = `${width}%`
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />
}
