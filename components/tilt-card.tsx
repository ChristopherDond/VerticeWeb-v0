"use client"

import { useRef, type ReactNode, type MouseEvent } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function TiltCard({ children, className, maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const shineRef = useRef<HTMLSpanElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 280, damping: 22, mass: 0.8 })
  const sry = useSpring(ry, { stiffness: 280, damping: 22, mass: 0.8 })

  const handleMouseMove = (e: MouseEvent) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const relX = (e.clientX - rect.left) / rect.width
    const relY = (e.clientY - rect.top) / rect.height
    rx.set(-(relY - 0.5) * 2 * maxTilt)
    ry.set((relX - 0.5) * 2 * maxTilt)
    if (shineRef.current) {
      shineRef.current.style.background = `radial-gradient(circle at ${relX * 100}% ${relY * 100}%, rgba(255,255,255,0.08), transparent 60%)`
      shineRef.current.style.opacity = "1"
    }
  }

  const reset = () => {
    rx.set(0)
    ry.set(0)
    if (shineRef.current) shineRef.current.style.opacity = "0"
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt-card ${className ?? ""}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      {children}
      <span ref={shineRef} className="tilt-shine" aria-hidden="true" />
    </motion.div>
  )
}
