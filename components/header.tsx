"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react"

const navLinks = [
  { label: "O problema", target: "problema" },
  { label: "Como funciona", target: "como-funciona" },
  { label: "Recursos", target: "recursos" },
  { label: "Para quem", target: "para-quem" },
  { label: "FAQ", target: "faq" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const isScrolled = true

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const element = document.getElementById(targetId)

    if (element) {
      const headerOffset = 100
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
      setIsOpen(false)
    }
  }

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "px-4 pt-4" : ""}`}>
      <div
        className={`max-w-7xl mx-auto transition-all duration-300 rounded-2xl ${
          isScrolled
            ? "bg-card/70 backdrop-blur-xl border border-border px-6 py-3"
            : "bg-background/90 backdrop-blur-md px-6 py-5"
        }`}
      >
        <div className="flex items-center justify-between">
          <a href="#" onClick={handleLogoClick} className="flex items-center gap-2 cursor-pointer">
            <svg
              className="w-6 h-6 text-primary transition-colors duration-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3 3 20h18L12 3z" />
              <circle cx="12" cy="3" r="1.5" fill="currentColor" stroke="none" />
            </svg>
            <span className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-300">
              Vértice
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleSmoothScroll(e, link.target)}
                className="text-sm transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-1">
            <a
              href="#lista-de-espera"
              onClick={(e) => handleSmoothScroll(e, "lista-de-espera")}
              className="relative flex items-center gap-0 border border-primary/30 rounded-full pl-5 pr-1 py-1 transition-all duration-300 group overflow-hidden cursor-pointer"
            >
              <span className="absolute inset-0 rounded-full scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300 bg-primary" />
              <span className="text-sm pr-3 relative z-10 transition-colors duration-300 text-foreground group-hover:text-primary-foreground">
                Entrar na lista de espera
              </span>
              <span className="w-8 h-8 rounded-full flex items-center justify-center relative z-10">
                <ArrowRight className="w-4 h-4 group-hover:opacity-0 absolute transition-opacity duration-300 text-foreground" />
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 text-foreground group-hover:text-primary-foreground" />
              </span>
            </a>
          </div>

          <button
            className="md:hidden text-foreground transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden mt-6 pb-6 flex flex-col gap-4 border-t border-border pt-6" aria-label="Menu móvel">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => handleSmoothScroll(e, link.target)}
                className="transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
              <a
                href="#lista-de-espera"
                onClick={(e) => handleSmoothScroll(e, "lista-de-espera")}
                className="relative flex items-center gap-0 border border-primary/30 rounded-full pl-5 pr-1 py-1 w-fit transition-all duration-300 group overflow-hidden cursor-pointer"
              >
                <span className="absolute inset-0 rounded-full scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300 bg-primary" />
                <span className="text-sm pr-3 relative z-10 transition-colors duration-300 text-foreground group-hover:text-primary-foreground">
                  Entrar na lista de espera
                </span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center relative z-10">
                  <ArrowRight className="w-4 h-4 group-hover:opacity-0 absolute transition-opacity duration-300 text-foreground" />
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 text-foreground group-hover:text-primary-foreground" />
                </span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
