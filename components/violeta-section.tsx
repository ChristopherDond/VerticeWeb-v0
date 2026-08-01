"use client"

import { useEffect, useRef } from "react"
import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const PHASES = [
  {
    v: "v1",
    title: "Fundação — MVP",
    body: "Tag manual, filtro de gênero e reputação entre verificadas.",
  },
  {
    v: "v2",
    title: "Verificação ativa",
    body: "E-mail + SMS, denúncia com escalonamento e resposta em 24h.",
  },
  {
    v: "v3",
    title: "Confiança total",
    body: "CPF verificado, moderação de foto e confiança por níveis.",
  },
]

export function VioletaSection() {
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(calc(-50% + ${sy * 0.04}px))`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translate3d(0, ${sy * -0.03}px, 0)`
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section className="section violeta" id="violeta">
      <div className="section-inner">
        <TiltCard maxTilt={3}>
          <div className="violeta-card">
            <div className="violeta-orb1" ref={orb1Ref} />
            <div className="violeta-orb2" ref={orb2Ref} />
            <div className="violeta-layout">
              <div>
                <Reveal>
                  <div className="v-tag">Protocolo Violeta</div>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="violeta-title">Um gargalo econômico pouco visível, mas decisivo.</h2>
                </Reveal>
                <Reveal delay={0.17}>
                  <p className="violeta-body">
                    Muitas mulheres limitam a clientela por medo de atender desconhecidos. O
                    Protocolo Violeta cria um espaço verificado e transforma medo em confiança
                    operacional.
                  </p>
                </Reveal>
                <Reveal delay={0.26}>
                  <div className="v-insight">
                    De <strong>10 clientes por medo</strong> para <strong>30 a 50 por confiança</strong>.
                  </div>
                </Reveal>
              </div>
              <div className="v-phases">
                {PHASES.map((phase, i) => (
                  <Reveal key={phase.v} delay={0.1 + i * 0.09}>
                    <div className="vp">
                      <span className="vp-v">{phase.v}</span>
                      <div>
                        <div className="vp-title">{phase.title}</div>
                        <div className="vp-body">{phase.body}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}
