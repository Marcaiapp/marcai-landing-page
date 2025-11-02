import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

type ContactForm = {
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
}

const Contact = () => {
  const [formData, setFormData] = useState<ContactForm>({} as ContactForm);

  // TODO fazer envio de email
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
  };

  const handleChange = (field: keyof ContactForm) => {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };
  }

  return (
    <div className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="text-center space-y-6 mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Entre em{" "}
              <span className="bg-linear-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                contato
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              Estamos aqui para ajudar você a transformar seu negócio. Fale conosco e descubra como o Marcaí pode revolucionar seus agendamentos.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-card-foreground flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  Envie sua mensagem
                </CardTitle>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">Nome *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={handleChange("name")}
                        placeholder="Seu nome"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange("email")}
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium">Telefone</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange("phone")}
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-medium">Empresa</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={handleChange("company")}
                        placeholder="Nome da empresa"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium">Assunto *</Label>
                    <Select
                      value={formData.subject}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, subject: value }))
                      }
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o assunto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="demo">
                          Quero uma demonstração
                        </SelectItem>
                        <SelectItem value="pricing">
                          Informações sobre preços
                        </SelectItem>
                        <SelectItem value="support">
                          Suporte técnico
                        </SelectItem>
                        <SelectItem value="partnership">Parcerias</SelectItem>
                        <SelectItem value="other">Outros assuntos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">Mensagem *</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange("message")}
                      placeholder="Conte-nos mais sobre sua necessidade..."
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Email Card */}
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-chart-2/20 rounded-xl flex items-center justify-center shrink-0 border border-chart-2/30">
                      <Mail className="w-6 h-6 text-chart-2" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2 text-card-foreground">Email</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Resposta em até 2 horas
                      </p>
                      <a
                        href="mailto:contato@marcai.com"
                        className="text-primary hover:text-primary/80 font-medium transition-colors"
                      >
                        contato@marcai.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Hours Card */}
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 bg-primary/5 border-primary/20">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0 border border-primary/30">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-3 text-card-foreground">
                        Horário de Atendimento
                      </h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p>📅 <span className="font-medium">Segunda a Sexta:</span> 8h às 18h</p>
                        <p>📅 <span className="font-medium">Sábado:</span> 9h às 14h</p>
                        <p>💬 <span className="font-medium">Suporte 24/7:</span> via chat</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 lg:mt-24 pt-16 lg:pt-20 border-t border-border">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Perguntas
                <span className="text-primary"> Frequentes</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Respostas rápidas para as dúvidas mais comuns
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  question: "Como funciona o período de teste?",
                  answer:
                    "Oferecemos 14 dias grátis com acesso completo a todas as funcionalidades, sem precisar cadastrar cartão de crédito.",
                },
                {
                  question: "Posso migrar meus dados atuais?",
                  answer:
                    "Sim! Nossa equipe ajuda na migração gratuita de dados de qualquer sistema anterior que você esteja usando.",
                },
                {
                  question: "O sistema funciona offline?",
                  answer:
                    "O aplicativo mobile funciona offline e sincroniza automaticamente quando a conexão for reestabelecida.",
                },
                {
                  question: "Vocês oferecem treinamento?",
                  answer:
                    "Sim, incluímos treinamento completo para você e sua equipe, além de materiais de apoio e suporte contínuo.",
                },
              ].map((faq, index) => (
                <Card key={index} className="shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6 lg:p-7">
                    <h3 className="font-semibold mb-3 text-card-foreground text-base lg:text-lg">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
