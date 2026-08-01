"use client"

import { useRef, type ReactNode, type MouseEvent } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.6 })

  const handleMouseMove = (e: MouseEvent) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    const dist = Math.hypot(dx, dy)
    const radius = Math.max(rect.width, rect.height) * 1.5
    if (dist < radius && dist > 0) {
      const pull = (1 - dist / radius) * strength * 16
      x.set((dx / dist) * pull)
      y.set((dy / dist) * pull)
    } else {
      x.set(0)
      y.set(0)
    }
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  )
}
