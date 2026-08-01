import { Reveal } from "./reveal"

const ODS = [
  { n: "ODS 1", label: "Erradicação da Pobreza", detail: "Aumento de renda de empreendedoras informais" },
  { n: "ODS 5", label: "Igualdade de Gênero", detail: "Protocolo Violeta desbloqueando potencial econômico feminino" },
  { n: "ODS 8", label: "Trabalho Decente e Crescimento", detail: "Formalização progressiva e geração de renda local" },
  { n: "ODS 10", label: "Redução das Desigualdades", detail: "Democratização do acesso a conhecimento de gestão" },
  { n: "ODS 17", label: "Parcerias para Implementação", detail: "Modelo B2B com Senac como âncora institucional" },
]

export function OdsSection() {
  return (
    <section className="section impacto" id="impacto">
      <div className="section-inner">
        <Reveal>
          <div className="chip">Impacto</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="stitle">Alinhado com os ODS da ONU</h2>
        </Reveal>
        <div className="ods-row">
          {ODS.map((ods, i) => (
            <Reveal key={ods.n} delay={i * 0.07} className="ods-c">
              <div className="ods-n">{ods.n}</div>
              <div className="ods-l">{ods.label}</div>
              <div className="ods-d">{ods.detail}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
