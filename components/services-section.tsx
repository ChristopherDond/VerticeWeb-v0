"use client"

import { Wallet, UsersRound, GraduationCap, Handshake, UserPlus, FileText, Sparkles, Rocket } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const problems = [
  {
    icon: Wallet,
    title: "Falta investimento",
    description: "Milhares de negócios com potencial nunca decolam por não encontrarem capital para crescer.",
  },
  {
    icon: UsersRound,
    title: "Falta networking",
    description: "Empreendedores sabem executar, mas ficam isolados — sem acesso às pessoas que abrem portas.",
  },
  {
    icon: GraduationCap,
    title: "Falta conhecimento",
    description: "Sem mentores e especialistas por perto, cada erro custa caro e o crescimento trava.",
  },
]

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Crie seu perfil",
    description: "Cadastre-se em minutos e mostre quem você é.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Conte sobre seu negócio",
    description: "Descreva seus objetivos, desafios e o que você procura.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "A IA encontra conexões",
    description: "Nosso match inteligente identifica perfis compatíveis com você.",
  },
  {
    icon: Handshake,
    step: "04",
    title: "Conheça parceiros",
    description: "Converse com investidores, mentores e especialistas certos.",
  },
  {
    icon: Rocket,
    step: "05",
    title: "Faça seu negócio crescer",
    description: "Transforme conexões em oportunidades reais de crescimento.",
  },
]

function AnimatedIcon({ Icon }: { Icon: any }) {
  const [isVisible, setIsVisible] = useState(false)
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (iconRef.current) {
      observer.observe(iconRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={iconRef} className="relative">
      <Icon
        className={`text-primary h-14 w-14 ${isVisible ? "animate-draw-icon" : ""}`}
        strokeWidth={1}
        style={{
          strokeDasharray: isVisible ? undefined : 1000,
          strokeDashoffset: isVisible ? undefined : 1000,
        }}
      />
    </div>
  )
}

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="problema" className="py-32 px-6 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-0">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[12vw] leading-none tracking-tighter text-secondary whitespace-nowrap">
          CONEXÕES
        </span>
      </div>

      <style jsx>{`
        @keyframes drawPath {
          from {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
        :global(.animate-draw-icon) :global(path),
        :global(.animate-draw-icon) :global(line),
        :global(.animate-draw-icon) :global(polyline),
        :global(.animate-draw-icon) :global(circle),
        :global(.animate-draw-icon) :global(rect) {
          animation: drawPath 2s ease-out forwards;
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={sectionRef} className="relative px-6 lg:px-8 py-16 lg:py-10 mb-24 overflow-hidden rounded-3xl">
          {/* Background image that spans full width */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/images/vertice-mission-bg.png"
              alt=""
              aria-hidden="true"
              className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                isVisible ? "scale-100" : "scale-110"
              }`}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Text content on top */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-1 lg:order-2">
              <p className="text-sm uppercase tracking-[0.2em] text-white/80 font-medium mb-4">O problema</p>
              <h2 className="font-sans md:text-4xl lg:text-5xl font-medium text-white text-balance mb-8 text-5xl">
                Talento não falta. Conexões, sim.
              </h2>
              <div className="space-y-6 text-white/90 leading-relaxed">
                <p>
                  Milhares de pequenos empreendedores dominam o próprio trabalho, mas não conseguem crescer. Falta
                  investimento, falta rede de contatos, faltam parceiros confiáveis.
                </p>
                <p>
                  A Vértice existe para mudar isso: um ecossistema onde você encontra exatamente quem precisa para
                  evoluir seu negócio. Não é rede social. Não é busca de emprego. É crescimento empresarial baseado em
                  conexões inteligentes.
                </p>
              </div>
              <div className="mt-10"></div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl hover:bg-secondary/60 transition-colors duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <AnimatedIcon Icon={problem.icon} />
              </div>
              <h3 className="text-xl font-medium mb-3 text-foreground">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{problem.description}</p>
            </div>
          ))}
        </div>

        <div id="como-funciona" className="text-center mb-20 scroll-mt-28">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Como funciona</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Cinco passos simples entre você e as pessoas certas para o seu negócio.
          </p>
        </div>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                key={index}
                className="group relative p-6 rounded-3xl bg-card border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-muted-foreground">{step.step}</span>
                </div>
                <div>
                  <h3 className="text-base font-medium mb-2 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
