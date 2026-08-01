"use client"

import { useEffect, useRef } from "react"
import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const BARRIERS = [
  {
    n: "01",
    title: "A gestão que nunca chegou",
    body: "Talento real, mas sem separação entre casa e negócio. Uma crise pequena derruba tudo que levou anos para construir.",
  },
  {
    n: "02",
    title: "O idioma corporativo como muralha",
    body: "Plataformas falam em jargão. O empreendedor não está fora por falta de capacidade, e sim por falta de tradução.",
  },
  {
    n: "03",
    title: "O teto de vidro do medo",
    body: "Quando o medo limita o alcance, a renda encolhe. O que poderia crescer vira teto antes da hora.",
  },
]

export function ProblemSection() {
  const quoteRef = useRef<HTMLQuoteElement>(null)

  useEffect(() => {
    const quote = quoteRef.current
    if (!quote) return
    const update = () => {
      const rect = quote.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const dist = Math.abs(viewportCenter - elementCenter)
      if (dist < window.innerHeight * 0.35) {
        quote.classList.remove("dof-blur")
        quote.classList.add("dof-focus")
      } else {
        quote.classList.remove("dof-focus")
        quote.classList.add("dof-blur")
      }
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <section className="section problema" id="problema">
      <div className="section-inner">
        <div className="prob-layout">
          <div>
            <Reveal>
              <div className="chip">O problema</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="stitle">Três barreiras que travam negócios promissores</h2>
            </Reveal>
            <Reveal delay={0.17}>
              <blockquote className="prob-quote dof-blur" ref={quoteRef}>
                &ldquo;O talento existe em todo lugar. O problema é que nem sempre ele é compreendido.&rdquo;
              </blockquote>
            </Reveal>
          </div>
          <div className="barriers">
            {BARRIERS.map((barrier, i) => (
              <Reveal key={barrier.n} delay={i * 0.09}>
                <TiltCard maxTilt={4}>
                  <div className="barrier">
                    <span className="barrier-n">{barrier.n}</span>
                    <div>
                      <div className="barrier-title">{barrier.title}</div>
                      <div className="barrier-body">{barrier.body}</div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
