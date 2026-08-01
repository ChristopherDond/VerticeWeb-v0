"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import Image from "next/image"
import { Magnetic } from "./magnetic"

const NAV_LINKS = [
  { label: "Problema", target: "problema" },
  { label: "Objetivo", target: "objetivo" },
  { label: "Como funciona", target: "como" },
  { label: "Pilares", target: "pilares" },
  { label: "Violeta", target: "violeta" },
  { label: "Contato", target: "visao" },
]

const MAILTO =
  "mailto:verticeportal@gmail.com?subject=Quero%20fazer%20parte%20do%20Vertice&body=Ol%C3%A1%2C%20Vertice!%20Quero%20fazer%20parte%20da%20plataforma."

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.target)).filter(
      Boolean,
    ) as HTMLElement[]
    if (sections.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.35, rootMargin: "-64px 0px -35% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault()
    setIsOpen(false)
    const el = document.getElementById(target)
    if (el) {
      const headerOffset = 72
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: y, behavior: "smooth" })
    }
  }

  const scrollTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setIsOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <nav
      ref={navRef}
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      aria-label="Navegação principal"
    >
      <a href="#" className="nav-brand" onClick={scrollTop} aria-label="Vertice — início">
        <Image
          src="/logo-vertice.png"
          alt="Vertice"
          width={500}
          height={500}
          className="nav-logo-img"
          priority
        />
        <span className="nav-name">Vertice</span>
      </a>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <li key={link.target}>
            <a
              href={`#${link.target}`}
              className={active === link.target ? "active" : ""}
              onClick={(e) => handleAnchor(e, link.target)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <Magnetic strength={0.3}>
          <a href={MAILTO} className="nav-cta">
            Fazer parte
          </a>
        </Magnetic>
        <button
          className={`nav-hamburger ${isOpen ? "open" : ""}`}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
