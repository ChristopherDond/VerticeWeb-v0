import { Languages, ShieldCheck, BadgeCheck } from "lucide-react"
import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const PILLS = [
  {
    icon: Languages,
    title: "Tradução",
    body: "Traduzimos talento operacional para o mercado e mercado para o empreendedor. Sem jargão.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança como alavanca",
    body: "O Protocolo Violeta não é custo. É a base que permite expandir com confiança real.",
  },
  {
    icon: BadgeCheck,
    title: "Compromisso comprovado",
    body: "A Trilha de Blindagem mostra seriedade pelo comportamento e pelo aprendizado, não por score bancário.",
  },
]

export function ManifestoSection() {
  return (
    <section className="section objetivo" id="objetivo">
      <div className="obj-bg" />
      <div className="section-inner obj-inner">
        <div className="obj-layout">
          <div>
            <Reveal>
              <div className="chip">Nosso objetivo</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="stitle">Adaptamos o mercado ao empreendedor, não o contrário.</h2>
            </Reveal>
            <Reveal delay={0.17}>
              <div className="obj-manifesto">
                <strong>O Vértice existe para ser a ponte.</strong>
                Em vez de exigir linguagem corporativa, fazemos perguntas simples. Em vez de
                crédito que vira pressão, aproximamos parceiros que investem tempo e
                conhecimento. Em vez de cursos genéricos, entregamos trilhas focadas no que o
                negócio precisa agora.
              </div>
            </Reveal>
          </div>
          <div className="obj-pillars-mini">
            {PILLS.map((pill, i) => (
              <Reveal key={pill.title} delay={0.1 + i * 0.09}>
                <TiltCard maxTilt={4}>
                  <div className="obj-pill">
                    <div className="obj-pill-icon">
                      <pill.icon size={16} strokeWidth={2} />
                    </div>
                    <div>
                      <div className="obj-pill-title">{pill.title}</div>
                      <div className="obj-pill-body">{pill.body}</div>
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
