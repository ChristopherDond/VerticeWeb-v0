"use client"

import { motion } from "framer-motion"
import { Sparkles, UsersRound, TrendingUp, GraduationCap, ShieldCheck, Handshake, MessagesSquare } from "lucide-react"
import { RealtimePropertyCard } from "./realtime-property-card"

const features = [
  {
    icon: Sparkles,
    title: "Match inteligente",
    description: "IA que cruza competências e objetivos para sugerir as conexões mais compatíveis.",
  },
  {
    icon: UsersRound,
    title: "Conexão entre empreendedores",
    description: "Encontre outros donos de negócio para trocar experiências e fechar parcerias.",
  },
  {
    icon: TrendingUp,
    title: "Busca por investidores",
    description: "Apresente seu negócio a investidores-anjo alinhados com o seu setor.",
  },
  {
    icon: GraduationCap,
    title: "Busca por mentores",
    description: "Aprenda com quem já trilhou o caminho e evite erros que custam caro.",
  },
  {
    icon: ShieldCheck,
    title: "Networking seguro",
    description: "Perfis verificados e ambiente confiável para conversas de negócio.",
  },
  {
    icon: Handshake,
    title: "Oportunidades de parceria",
    description: "Descubra parceiros estratégicos para expandir sua operação.",
  },
  {
    icon: MessagesSquare,
    title: "Comunidade empreendedora",
    description: "Faça parte de um ecossistema ativo que cresce junto com você.",
  },
]

export function FeaturesSection() {
  return (
    <section id="recursos" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-center pointer-events-none z-0">
        <span className="font-bold text-center text-[20vw] sm:text-[18vw] md:text-[16vw] lg:text-[14vw] leading-none tracking-tighter text-secondary whitespace-nowrap">
          CRESÇA
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <RealtimePropertyCard />
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">
                Tudo o que você precisa para crescer
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Recursos pensados para transformar conexões em oportunidades reais — do primeiro contato à parceria
                fechada.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-start p-3 rounded-xl hover:bg-secondary/60 transition-colors duration-300 gap-3"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-primary" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{feature.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
