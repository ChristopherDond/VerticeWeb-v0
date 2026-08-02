const KEYWORDS = [
  "Tradução",
  "Segurança",
  "Conexão",
  "Conexão Verificada",
  "Trilha de Blindagem",
  "Protocolo Violeta",
  "Parceiros Estratégicos",
  "Match Inteligente",
]

function MarqueeGroup() {
  return (
    <div className="marquee-group">
      {KEYWORDS.map((item, i) => (
        <span className="marquee-item" key={i}>
          <span>{item}</span>
          <span className="marquee-dot">◆</span>
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  )
}
