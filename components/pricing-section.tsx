"use client"

import { useRef, useEffect, useState } from "react"
import { Rocket, TrendingUp, GraduationCap, Briefcase, Handshake } from "lucide-react"

const audiences = [
  {
    icon: Rocket,
    title: "Empreendedores",
    subtitle: "MEIs, autônomos e donos de pequenos negócios",
    description:
      "Encontre investimento, mentoria e parceiros para tirar seu negócio do lugar e crescer com consistência.",
    highlights: ["Acesso a investidores", "Mentorias práticas", "Parcerias estratégicas"],
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: TrendingUp,
    title: "Investidores",
    subtitle: "Investidores-anjo e fundos",
    description:
      "Descubra negócios promissores com perfis verificados e informações claras sobre estágio e potencial.",
    highlights: ["Deal flow qualificado", "Perfis verificados", "Match por setor"],
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: GraduationCap,
    title: "Mentores",
    subtitle: "Executivos e empreendedores experientes",
    description:
      "Compartilhe sua experiência com quem mais precisa e construa relações que também geram oportunidades.",
    highlights: ["Mentorados compatíveis", "Agenda flexível", "Impacto real"],
    gradient: "from-purple-500 to-fuchsia-600",
  },
  {
    icon: Briefcase,
    title: "Especialistas",
    subtitle: "Consultores e profissionais de nicho",
    description:
      "Conecte-se a negócios que precisam exatamente da sua expertise, de marketing a finanças e operações.",
    highlights: ["Demanda qualificada", "Projetos sob medida", "Reputação na comunidade"],
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    icon: Handshake,
    title: "Parceiros",
    subtitle: "Empresas e prestadores estratégicos",
    description:
      "Encontre negócios complementares ao seu para criar parcerias comerciais que beneficiam os dois lados.",
    highlights: ["Sinergia de mercado", "Alcance ampliado", "Crescimento conjunto"],
    gradient: "from-violet-600 to-indigo-500",
  },
]

function AudienceCard({ audience }: { audience: (typeof audiences)[number] }) {
  const Icon = audience.icon
  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden rounded-3xl bg-white"
      style={{
        boxShadow:
          "rgba(76, 29, 149, 0.06) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(76, 29, 149, 0.04) 0px 12px 12px -6px, rgba(76, 29, 149, 0.04) 0px 24px 24px -12px",
      }}
    >
      <div className={`relative w-full bg-gradient-to-br ${audience.gradient} p-6 pb-8`}>
        <span className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
        </span>
        <h3 className="text-2xl font-bold text-white text-balance">{audience.title}</h3>
        <p className="text-sm text-white/80 mt-1">{audience.subtitle}</p>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <p className="text-sm text-slate-600 leading-relaxed mb-5">{audience.description}</p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {audience.highlights.map((highlight, index) => (
            <span key={index} className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PricingSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const positionRef = useRef(0)
  const animationRef = useRef<number>()

  const duplicatedAudiences = [...audiences, ...audiences, ...audiences]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const speed = isHovered ? 0.3 : 1 // Slow down on hover
    let lastTime = performance.now()

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime
      lastTime = currentTime

      positionRef.current += speed * (deltaTime / 16)

      const totalWidth = scrollContainer.scrollWidth / 3

      if (positionRef.current >= totalWidth) {
        positionRef.current = 0
      }

      scrollContainer.style.transform = `translateX(-${positionRef.current}px)`
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isHovered])

  return (
    <section id="para-quem" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Para quem é a Vértice</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Um ecossistema completo onde cada perfil encontra valor — e todos crescem juntos.
        </p>
      </div>

      <div className="relative w-full" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div ref={scrollRef} className="flex gap-6" style={{ width: "fit-content" }}>
          {duplicatedAudiences.map((audience, index) => (
            <div key={index} className="flex-shrink-0 w-[85vw] sm:w-[60vw] lg:w-[380px]">
              <AudienceCard audience={audience} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
