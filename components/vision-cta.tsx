import { Instagram, Mail } from "lucide-react"
import { Reveal } from "./reveal"
import { Magnetic } from "./magnetic"

const MAILTO =
  "mailto:verticeportal@gmail.com?subject=Quero%20fazer%20parte%20do%20Vertice&body=Ol%C3%A1%2C%20Vertice!%20Quero%20fazer%20parte%20da%20plataforma."

export function VisionCta() {
  return (
    <section className="section visao" id="visao">
      <div className="visao-glow" />
      <div className="visao-inner">
        <Reveal>
          <h2 className="visao-title">
            Não é sobre salvar uma loja.
            <em>É sobre um colchão de prosperidade.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="visao-body">
            Quando uma empreendedora encontra o parceiro certo, aprende o básico de gestão e
            opera com segurança, ela cresce, contrata e fortalece a economia do bairro.
          </p>
        </Reveal>
        <Reveal delay={0.17}>
          <div className="visao-actions">
            <Magnetic>
              <a href={MAILTO} className="btn-grad">
                Quero fazer parte
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#pilares" className="btn-ghost">
                Explorar os pilares
              </a>
            </Magnetic>
          </div>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="visao-contact">
            <a href="https://instagram.com/verticeportal" target="_blank" rel="noopener noreferrer">
              <Instagram size={15} strokeWidth={1.8} />
              instagram.com/verticeportal
            </a>
            <span className="visao-contact-sep">·</span>
            <a href="mailto:verticeportal@gmail.com">
              <Mail size={15} strokeWidth={1.8} />
              verticeportal@gmail.com
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
