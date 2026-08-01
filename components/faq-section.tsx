import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "O que é a Vértice?",
    answer:
      "A Vértice é uma plataforma de crescimento empresarial que conecta pequenos empreendedores, autônomos, investidores, mentores, especialistas e parceiros estratégicos. Não é uma rede social comum nem um site de empregos: é um ecossistema onde você encontra exatamente quem precisa para evoluir seu negócio.",
  },
  {
    question: "Quanto custa?",
    answer:
      "Durante o lançamento, o acesso pela lista de espera será gratuito. Depois, teremos um plano gratuito com recursos essenciais e planos pagos com funcionalidades avançadas, como matches ilimitados e destaque de perfil. Os valores serão divulgados em breve.",
  },
  {
    question: "Como funciona o Match?",
    answer:
      "Nossa IA analisa seu perfil, seu negócio, seus objetivos e o que você procura. A partir disso, ela cruza essas informações com os demais membros da plataforma e sugere as conexões mais compatíveis — sejam investidores, mentores, especialistas ou parceiros.",
  },
  {
    question: "Posso procurar investidores?",
    answer:
      "Sim! A busca por investimento é um dos principais recursos da Vértice. Você apresenta seu negócio de forma estruturada e a plataforma o conecta a investidores-anjo com interesse no seu setor e estágio de negócio.",
  },
  {
    question: "Posso encontrar sócios?",
    answer:
      "Pode. Muitos empreendedores usam a Vértice justamente para encontrar sócios com competências complementares. O match inteligente identifica perfis que preenchem as lacunas do seu negócio, seja em tecnologia, vendas, operações ou gestão.",
  },
  {
    question: "Quando será lançada?",
    answer:
      "Estamos na fase final de desenvolvimento. Quem entrar na lista de espera terá acesso antecipado, participará dos primeiros matches e ainda receberá benefícios exclusivos de fundador. Entre agora e garanta sua vaga!",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Perguntas frequentes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Tudo o que você precisa saber sobre a Vértice. Ficou com alguma dúvida? Fale com a gente.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3 py-0 my-0">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/40"
            >
              <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
