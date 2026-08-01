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

export function Marquee() {
  const items = [...KEYWORDS, ...KEYWORDS]
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} style={{ display: "contents" }}>
            <span>{item}</span>
            <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
