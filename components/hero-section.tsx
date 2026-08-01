"use client"
import type React from "react"
import { useEffect, useState } from "react"
import { ArrowUpRight, ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react"
import { AnimatedText } from "./animated-text"

function scrollToId(e: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
  e.preventDefault()
  const element = document.getElementById(targetId)
  if (element) {
    const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 100
    window.scrollTo({ top: offsetPosition, behavior: "smooth" })
  }
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let rafId: number
    let currentProgress = 0

    const handleScroll = () => {
      const scrollY = window.scrollY
      const maxScroll = 400
      const targetProgress = Math.min(scrollY / maxScroll, 1)

      const smoothUpdate = () => {
        currentProgress += (targetProgress - currentProgress) * 0.1

        if (Math.abs(targetProgress - currentProgress) > 0.001) {
          setScrollProgress(currentProgress)
          rafId = requestAnimationFrame(smoothUpdate)
        } else {
          setScrollProgress(targetProgress)
        }
      }

      cancelAnimationFrame(rafId)
      smoothUpdate()
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const easeOutQuad = (t: number) => t * (2 - t)
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

  const scale = 1 - easeOutQuad(scrollProgress) * 0.15
  const borderRadius = easeOutCubic(scrollProgress) * 48
  const heightVh = 100 - easeOutQuad(scrollProgress) * 37.5

  return (
    <section className="pt-32 pb-12 px-6 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 top-0">
        <div
          className="w-full will-change-transform overflow-hidden"
          style={{
            transform: `scale(${scale})`,
            borderRadius: `${borderRadius}px`,
            height: `${heightVh}vh`,
          }}
        >
          <img
            src="/images/vertice-hero-bg.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none z-[5] flex items-end justify-center"
        style={{
          transform: `translateY(${scrollProgress * 150}px)`,
          opacity: 1 - scrollProgress * 0.8,
          height: "100%",
        }}
      >
        <span className="block text-white/90 font-bold text-[22vw] sm:text-[20vw] md:text-[18vw] lg:text-[16vw] tracking-tighter select-none text-center leading-none">
          VÉRTICE
        </span>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="text-center mb-10">
          <div
            className={`transition-all duration-1000 delay-[800ms] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
          >
            <h1 className="font-serif text-[2.75rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-normal leading-tight mb-6 w-full px-4 max-w-6xl mx-auto text-balance text-white">
              <AnimatedText
                text="Conectando pessoas."
                delay={0.3}
                className="font-bold text-center leading-[0.95] tracking-tighter font-serif text-white block"
              />
              <AnimatedText
                text="Construindo negócios."
                delay={1.1}
                className="font-bold text-center leading-[0.95] tracking-tighter font-serif text-white/80 block"
              />
            </h1>
          </div>

          <p
            className={`max-w-2xl mx-auto text-white/80 text-base md:text-lg leading-relaxed mb-10 transition-all duration-1000 delay-[1600ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            A Vértice conecta empreendedores a investidores, mentores, especialistas e parceiros estratégicos. As
            conexões certas para o seu negócio crescer de verdade.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-[1900ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <a
              href="#lista-de-espera"
              onClick={(e) => scrollToId(e, "lista-de-espera")}
              className="relative flex items-center justify-center gap-0 bg-white text-black rounded-full pl-6 pr-1.5 py-1.5 transition-all duration-300 group overflow-hidden cursor-pointer"
            >
              <span className="text-sm font-medium pr-4">Entrar na lista de espera</span>
              <span className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </span>
            </a>

            <a
              href="#problema"
              onClick={(e) => scrollToId(e, "problema")}
              className="relative flex items-center justify-center gap-0 border border-white/40 rounded-full pl-6 pr-1.5 py-1.5 transition-all duration-300 group overflow-hidden cursor-pointer backdrop-blur-sm"
            >
              <span className="absolute inset-0 bg-white rounded-full scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300" />
              <span className="text-sm text-white group-hover:text-black pr-4 relative z-10 transition-colors duration-300">
                Saiba mais
              </span>
              <span className="w-10 h-10 rounded-full flex items-center justify-center relative z-10">
                <ArrowRight className="w-4 h-4 text-white group-hover:opacity-0 absolute transition-opacity duration-300" />
                <ArrowUpRight className="w-4 h-4 text-white group-hover:text-black opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-8">
          <div
            className={`w-full max-w-sm will-change-transform transition-all duration-[1500ms] ease-out delay-[1000ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[200px]"
            }`}
          >
            {/* Glass mockup of the platform match */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 text-left shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-white/90" />
                <p className="text-sm font-medium text-white">Match inteligente encontrado</p>
              </div>
              <div className="flex items-center gap-3 mb-3 rounded-xl bg-white/10 p-3">
                <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-white" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-white font-medium truncate">Ana, confeiteira MEI</p>
                  <p className="text-xs text-white/70 truncate">Busca: investimento e mentoria</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-white" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-white font-medium truncate">Carlos, investidor-anjo</p>
                  <p className="text-xs text-white/70 truncate">Interesse: negócios de alimentação</p>
                </div>
              </div>
              <p className="text-center text-xs text-white/60 mt-4">98% de compatibilidade</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
