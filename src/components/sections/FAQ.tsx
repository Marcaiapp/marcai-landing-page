import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export default function FAQ() {
  const faqItems = [
    {
      question: "Posso cancelar a qualquer momento?",
      answer:
        "Sim! Você pode cancelar seu plano a qualquer momento sem multas ou taxas adicionais. O acesso continua até o final do período pago.",
    },
    {
      question: "Como funciona o teste grátis?",
      answer:
        "Você tem 14 dias completos para testar todas as funcionalidades sem pagar nada. Não pedimos cartão de crédito para começar.",
    },
    {
      question: "Posso alterar meu plano depois?",
      answer:
        "Claro! Você pode adicionar ou remover funcionários, cupons e admins a qualquer momento. As mudanças são aplicadas no próximo ciclo.",
    },
    {
      question: "Os dados ficam seguros?",
      answer:
        "Sim! Utilizamos criptografia de nível bancário e backup automático. Seus dados estão protegidos em servidores seguros no Brasil.",
    },
    {
      question: "Qual é o suporte disponível?",
      answer:
        "Oferecemos suporte 24/7 via chat, email e telefone. Nossa equipe está sempre pronta para ajudar com dúvidas e problemas técnicos.",
    },
    {
      question: "Como faço para migrar meus dados?",
      answer:
        "Nossa equipe realiza a migração gratuita de seus dados atuais. Entramos em contato para agendar o melhor momento para fazer a transição.",
    },
  ]

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Perguntas
              <span className="text-primary"> Frequentes</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Esclareça suas dúvidas sobre os planos e funcionalidades do Marcaí
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion
            type="single"
            collapsible
            className="space-y-4 lg:space-y-6"
          >
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
