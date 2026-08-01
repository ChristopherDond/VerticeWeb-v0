"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"

export function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section id="lista-de-espera" className="py-32 px-6 pb-80 relative overflow-hidden scroll-mt-28">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[18vw] font-bold font-sans tracking-tighter leading-none text-secondary whitespace-nowrap">
          COMECE
        </span>
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-normal leading-tight mb-6 font-serif text-balance">
          O crescimento do seu negócio começa aqui
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          Entre na lista de espera e garanta acesso antecipado à Vértice, com benefícios exclusivos para os primeiros
          membros.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl bg-primary/10 border border-primary/30 px-6 py-5 max-w-md mx-auto">
            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
            <p className="text-sm text-foreground text-left">
              Pronto! Você está na lista de espera. Em breve entraremos em contato com seu acesso antecipado.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <label htmlFor="waitlist-email" className="sr-only">
              Seu melhor e-mail
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              className="flex-1 rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="relative flex items-center justify-center gap-0 bg-primary text-primary-foreground rounded-full pl-6 pr-1.5 py-1.5 transition-all duration-300 hover:bg-primary/90 group overflow-hidden"
            >
              <span className="text-sm font-medium pr-4 whitespace-nowrap">Entrar na Lista de Espera</span>
              <span className="w-9 h-9 bg-primary-foreground rounded-full flex items-center justify-center flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 text-primary" />
              </span>
            </button>
          </form>
        )}

        <p className="text-xs text-muted-foreground mt-6">Sem spam. Você pode sair da lista quando quiser.</p>
      </div>
    </section>
  )
}
