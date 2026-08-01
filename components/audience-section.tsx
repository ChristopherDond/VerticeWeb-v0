import { Store, GraduationCap, Landmark } from "lucide-react"
import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const AUDIENCE = [
  {
    icon: Store,
    title: "A empreendedora informal",
    body: "Costureira, confeiteira, manicure ou cuidadora. Vende rápido, mas ainda não enxerga o lucro com clareza.",
    pill: "Perfil primário",
  },
  {
    icon: GraduationCap,
    title: "O parceiro estratégico",
    body: "Estudante ou recém-formado que quer experiência real e troca justa por crescimento.",
    pill: "Parceiro de conhecimento",
  },
  {
    icon: Landmark,
    title: "O cliente B2B",
    body: "Bancos, fintechs e marcas que precisam alcançar o mercado subbancarizado com confiança.",
    pill: "Motor de sustentabilidade",
  },
]

export function AudienceSection() {
  return (
    <section className="section paraquem" id="paraquem">
      <div className="section-inner">
        <Reveal>
          <div className="chip">Para quem</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="stitle">Quem o Vértice conecta</h2>
        </Reveal>
        <div className="pq-grid">
          {AUDIENCE.map((persona, i) => (
            <Reveal key={persona.title} delay={i * 0.09}>
              <TiltCard>
                <div className="pq-card">
                  <div className="pq-ico">
                    <persona.icon size={24} strokeWidth={1.6} />
                  </div>
                  <div className="pq-title">{persona.title}</div>
                  <p className="pq-body">{persona.body}</p>
                  <span className="pq-pill">{persona.pill}</span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
