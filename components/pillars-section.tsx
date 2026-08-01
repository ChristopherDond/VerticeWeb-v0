import { Handshake, ShieldCheck, Link2 } from "lucide-react"
import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const PILLARS = [
  {
    idx: "PILAR 01",
    icon: Handshake,
    title: "Prestar e Requisitar Serviço",
    body: "Quem sabe fazer cadastra o que oferece; quem precisa busca e solicita. A reputação nasce das trocas reais.",
    items: [
      "Perfis com portfólio visual",
      "Busca por categoria de serviço e região",
      "Sistema de avaliação mútua com histórico",
      "Suporte a comércios físicos e ateliês",
    ],
  },
  {
    idx: "PILAR 02",
    icon: ShieldCheck,
    title: "Protocolo Violeta",
    body: "Segurança não é custo. É a base para mulheres se conectarem com confiança e expandirem.",
    items: [
      "Verificação progressiva por camadas",
      "Denúncia com resposta garantida em 24h",
      "Reputação visível apenas entre verificadas",
      "Níveis: Verificada · Verificada+ · Embaixadora",
    ],
  },
  {
    idx: "PILAR 03",
    icon: Link2,
    title: "Parceiros Estratégicos",
    body: "O empreendedor declara a lacuna e o parceiro a competência. O foco é parceria, não tarefa avulsa.",
    items: ["Participação nos resultados por prazo", "Troca de serviços formalizada", "Mentoria com certificação digital"],
  },
]

export function PillarsSection() {
  return (
    <section className="section pilares" id="pilares">
      <div className="section-inner">
        <Reveal>
          <div className="chip">Os pilares</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="stitle">Três frentes, uma plataforma</h2>
        </Reveal>
        <div className="pilares-grid">
          {PILLARS.map((pilar, i) => (
            <Reveal key={pilar.idx} delay={i * 0.09}>
              <TiltCard>
                <div className="pilar">
                  <div className="pilar-glow" />
                  <div className="pilar-ico">
                    <pilar.icon size={20} strokeWidth={2} />
                  </div>
                  <span className="pilar-idx">{pilar.idx}</span>
                  <h3 className="pilar-title">{pilar.title}</h3>
                  <p className="pilar-body">{pilar.body}</p>
                  <ul className="pilar-list">
                    {pilar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
