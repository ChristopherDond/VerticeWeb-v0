"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Magnetic } from "./magnetic"

const HeroScene = dynamic(() => import("./hero-scene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
})

const EASE = [0.16, 1, 0.3, 1] as const

function scrollToId(e: MouseEvent<HTMLAnchorElement>, targetId: string) {
  e.preventDefault()
  const element = document.getElementById(targetId)
  if (element) {
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 72
    window.scrollTo({ top: offsetPosition, behavior: "smooth" })
  }
}

function AnimatedStat({
  value,
  prefix = "",
  suffix = "",
  label,
}: {
  value: number
  prefix?: string
  suffix?: string
  label: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    let start: number | null = null
    const duration = 1400
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))
    const step = (ts: number) => {
      if (start === null) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      setDisplay(Math.round(easeOutExpo(progress) * value))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <div ref={ref} className="hstat">
      <div className="hstat-num">
        {prefix}
        {display}
        {suffix}
      </div>
      <div className="hstat-label">{label}</div>
    </div>
  )
}

export function HeroSection() {
  const logoWrapRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let hintHidden = false
    const onScroll = () => {
      const sy = window.scrollY
      if (logoWrapRef.current) {
        logoWrapRef.current.style.transform = `translate3d(0, ${sy * 0.15}px, 0)`
      }
      if (hintRef.current && !hintHidden && sy > 80) {
        hintRef.current.classList.add("hidden")
        hintHidden = true
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section className="hero" id="hero">
      <HeroScene />

      <div ref={logoWrapRef} className="hero-logo-wrap">
        <Image
          src="/logo-vertice.png"
          alt="Vértice"
          width={500}
          height={500}
          className="hero-logo"
          priority
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.38, ease: EASE }}
        className="hero-chip"
      >
        Plataforma de conexão e capacitação
      </motion.div>

      <h1 className="hero-title">
        <motion.span
          style={{ display: "block" }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.5, ease: EASE }}
        >
          O ponto onde o talento encontra
        </motion.span>
        <motion.strong
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.62, ease: EASE }}
        >
          <span className="accent">a gestão.</span>
        </motion.strong>
      </h1>

      <motion.p
        className="hero-sub"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.76, ease: EASE }}
      >
        Vértice conecta quem <em>faz</em> com quem <em>sabe gerir</em> — com linguagem simples,
        segurança e apoio para crescer.
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.9, ease: EASE }}
      >
        <Magnetic>
          <a href="#pilares" className="btn-grad" onClick={(e) => scrollToId(e, "pilares")}>
            Conhecer a plataforma
          </a>
        </Magnetic>
        <Magnetic>
          <a href="#problema" className="btn-ghost" onClick={(e) => scrollToId(e, "problema")}>
            Ver o problema
          </a>
        </Magnetic>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.05, ease: EASE }}
      >
        <AnimatedStat value={72} suffix="%" label="dos MEIs não separam contas pessoais das do negócio" />
        <AnimatedStat value={56} suffix="%" label="dos micro-negócios fecham antes de 5 anos" />
        <AnimatedStat value={80} prefix="−" suffix="%" label="de renda perdida quando o medo limita o alcance" />
      </motion.div>

      <motion.p
        className="stats-source"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
      >
        Fontes: IBGE · SEBRAE · levantamento Vértice
      </motion.p>

      <div className="scroll-hint" ref={hintRef}>
        <span>Explore</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  )
}
