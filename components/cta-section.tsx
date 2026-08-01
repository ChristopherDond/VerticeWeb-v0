import { Zap, Target, Clock, Lightbulb, GraduationCap, DoorOpen } from "lucide-react"
import { AnimatedRevenueChart } from "./animated-revenue-chart"

const benefits = [
  {
    icon: Zap,
    title: "Cresça mais rápido",
    description: "Acelere seu negócio com as conexões que fariam anos de diferença.",
  },
  {
    icon: Target,
    title: "Encontre as pessoas certas",
    description: "Sem tentativa e erro: o match inteligente aproxima quem combina com você.",
  },
  {
    icon: Clock,
    title: "Economize tempo",
    description: "Menos eventos aleatórios e mensagens frias, mais conversas que geram resultado.",
  },
  {
    icon: Lightbulb,
    title: "Valide suas ideias",
    description: "Teste hipóteses com quem entende do mercado antes de investir pesado.",
  },
  {
    icon: GraduationCap,
    title: "Aprenda com especialistas",
    description: "Mentorias e trocas com quem já passou pelos mesmos desafios.",
  },
  {
    icon: DoorOpen,
    title: "Multiplique oportunidades",
    description: "Cada conexão certa abre portas para novas parcerias e clientes.",
  },
]

export function CTASection() {
  return (
    <section id="beneficios" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[20vw] font-bold font-sans tracking-tighter leading-none text-secondary whitespace-nowrap">
          EVOLUA
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-normal leading-tight max-w-4xl mx-auto mb-6 font-serif">
            Benefícios que mudam o jogo
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
            Mais do que uma plataforma: um atalho para o crescimento que o seu negócio merece.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all duration-300"
                >
                  <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-base font-medium text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>

          <div className="flex justify-center">
            <AnimatedRevenueChart />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-16 mt-20">
          <div className="text-center">
            <p className="text-7xl font-light text-foreground">10K+</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Na lista de espera</p>
          </div>
          <div className="text-center">
            <p className="text-7xl font-light text-foreground">5K+</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Conexões previstas</p>
          </div>
          <div className="text-center">
            <p className="text-7xl font-light text-foreground">98%</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Compatibilidade média</p>
          </div>
        </div>
      </div>
    </section>
  )
}
