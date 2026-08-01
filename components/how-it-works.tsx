import { Reveal } from "./reveal"

const STEPS = [
  {
    n: "01",
    title: "Cadastro humano",
    body: "Perguntas simples sobre o que você faz, onde está e o que precisa para crescer.",
  },
  {
    n: "02",
    title: "Trilha de Blindagem",
    body: "Micro-cursos curtos antes do primeiro match. Compromisso de quem faz, segurança de quem investe.",
  },
  {
    n: "03",
    title: "Match inteligente",
    body: "A lacuna cruza com a competência e as duas partes escolhem a forma da parceria.",
  },
  {
    n: "04",
    title: "Parceria com escrow",
    body: "Pagamento retido e liberado só após a entrega. Confiança com garantia real.",
  },
]

export function HowItWorks() {
  return (
    <section className="section como" id="como">
      <div className="section-inner">
        <Reveal>
          <div className="chip">Como funciona</div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="stitle">Do cadastro à parceria, sem burocracia</h2>
        </Reveal>
        <div className="steps">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={0.08 + i * 0.09}>
              <div className="step">
                <div className="step-dot">{step.n}</div>
                <div className="step-title">{step.title}</div>
                <div className="step-body">{step.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
