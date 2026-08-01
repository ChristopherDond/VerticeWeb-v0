import { Reveal } from "./reveal"
import { TiltCard } from "./tilt-card"

const REVENUE = [
  { label: "Custódia de pagamentos (Match Verificado)", tag: "Por transação" },
  { label: "Acesso B2B corporativo", tag: "Recorrente" },
  { label: "Cursos premium — Trilha de Blindagem", tag: "Por venda" },
  { label: "Parcerias institucionais", tag: "Projetos" },
]

const COMPARISON: { label: string; vertice: string; mercado: string }[] = [
  { label: "Linguagem", vertice: "Acessível", mercado: "Corporativa" },
  { label: "Capital oferecido", vertice: "Humano + financeiro", mercado: "Só financeiro" },
  { label: "Segurança feminina", vertice: "Protocolo Violeta", mercado: "Inexistente" },
  { label: "Educação integrada", vertice: "Personalizada e planejada", mercado: "Genérica ou ausente" },
  { label: "Score alternativo", vertice: "Comportamento + aprendizado", mercado: "Histórico bancário" },
]

export function BusinessModel() {
  return (
    <section className="section modelo" id="modelo">
      <div className="section-inner">
        <Reveal>
          <div className="chip">Modelo de negócio</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="stitle">Sustentável por design</h2>
        </Reveal>
        <div className="modelo-grid">
          <Reveal delay={0.1}>
            <TiltCard maxTilt={4}>
              <div className="mbox">
                <div className="mbox-title">Fontes de receita</div>
                {REVENUE.map((row) => (
                  <div className="frow" key={row.label}>
                    <span className="frow-label">{row.label}</span>
                    <span className="frow-tag">{row.tag}</span>
                  </div>
                ))}
                <div className="mbox-note">
                  O topo sustenta a base. É subvenção cruzada aplicada ao produto.
                </div>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal delay={0.19}>
            <TiltCard maxTilt={4}>
              <div className="mbox">
                <div className="mbox-title">Vertice vs. plataformas tradicionais</div>
                <table className="dtable">
                  <thead>
                    <tr>
                      <th>Diferencial</th>
                      <th>Vertice</th>
                      <th>Mercado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.map((row) => (
                      <tr key={row.label}>
                        <td>{row.label}</td>
                        <td className="yes">{row.vertice}</td>
                        <td className="no">{row.mercado}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
