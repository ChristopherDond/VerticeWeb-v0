import Image from "next/image"
import { Instagram, Mail } from "lucide-react"

const FOOTER_LINKS = [
  { label: "Problema", target: "#problema" },
  { label: "Objetivo", target: "#objetivo" },
  { label: "Pilares", target: "#pilares" },
  { label: "Protocolo Violeta", target: "#violeta" },
]

export function Footer() {
  return (
    <footer className="footer-site">
      <div className="footer-brand">
        <Image
          src="/logo-vertice.png"
          alt="Vertice"
          width={500}
          height={500}
          className="footer-logo-img"
        />
        <span className="footer-name">Vertice</span>
      </div>

      <ul className="footer-links">
        {FOOTER_LINKS.map((link) => (
          <li key={link.target}>
            <a href={link.target}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="footer-contact">
        <div className="footer-social">
          <a
            href="https://instagram.com/verticeportal"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
            aria-label="Instagram"
          >
            <Instagram size={15} strokeWidth={1.8} />
          </a>
          <a href="mailto:verticeportal@gmail.com" title="E-mail" aria-label="E-mail">
            <Mail size={15} strokeWidth={1.8} />
          </a>
        </div>
        <div className="footer-copy">
          Empreenda Senac 2026 · 19ª Edição
          <br />
          Taboão da Serra — Brasil
        </div>
      </div>
    </footer>
  )
}
