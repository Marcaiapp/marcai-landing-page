import { ArrowRight, Search, Clock, CreditCard, Bell, User, Star, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router"

export default function Cliente() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6 lg:space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-primary/10 text-primary border-primary/20 w-fit">
                    ✨ Agendamentos Inteligentes
                  </Badge>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    Seus agendamentos,{" "}
                    <span className="bg-linear-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                      simplificados
                    </span>
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-2xl">
                    Reserve seus serviços favoritos em segundos. Encontre profissionais, escolha horários e pague de forma segura.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button asChild size="lg" className="h-12 shadow-lg">
                    <Link to="/register">
                      Começar Agora
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-12">
                    <Link to="/">Conhecer Profissionais</Link>
                  </Button>
                </div>

                {/* Benefits */}
                <div className="space-y-3 pt-4">
                  {[
                    "Reserva em menos de 1 minuto",
                    "Lembretes automáticos por SMS",
                    "Pagamento seguro com PIX",
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Visual */}
              <div className="relative h-96 lg:h-full min-h-96 hidden lg:block">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5 rounded-3xl"></div>
                <div className="relative h-full flex items-center justify-center">
                  <div className="space-y-4 w-full px-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Search className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-foreground">Buscar serviços</span>
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 bg-white/30 rounded-full w-full"></div>
                        <div className="h-2 bg-white/20 rounded-full w-2/3"></div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-foreground">Escolher horário</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {["10:00", "14:30", "16:00"].map((time) => (
                          <div key={time} className="bg-primary/30 text-primary text-xs font-medium p-2 rounded text-center">
                            {time}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <Badge className="bg-primary/10 text-primary border-primary/20 mx-auto">
                Como Funciona
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Apenas 4 passos simples
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Desde a busca até o agendamento confirmado, tudo é rápido e intuitivo
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: Search, title: "Buscar", desc: "Encontre profissionais e serviços" },
                { icon: Star, title: "Avaliar", desc: "Veja reviews e disponibilidade" },
                { icon: Clock, title: "Agendar", desc: "Escolha data e horário" },
                { icon: CreditCard, title: "Confirmar", desc: "Pague e receba confirmação" },
              ].map((step, i) => (
                <div key={i} className="relative">
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="font-semibold text-lg">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 -right-3 w-6 h-0.5 bg-primary/30"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section id="services" className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Serviços mais procurados
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Milhares de clientes já encontraram seus profissionais favoritos
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { emoji: "✂️", name: "Cabelo", count: "2.4k+" },
                { emoji: "💄", name: "Maquiagem", count: "1.8k+" },
                { emoji: "💆", name: "Estética", count: "3.1k+" },
                { emoji: "🧘", name: "Bem-estar", count: "2.9k+" },
                { emoji: "👗", name: "Moda", count: "1.5k+" },
                { emoji: "💪", name: "Fitness", count: "2.2k+" },
              ].map((service, i) => (
                <Card key={i} className="border-0 bg-linear-to-br from-primary/5 to-transparent hover:shadow-lg transition-shadow">
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="text-5xl">{service.emoji}</div>
                    <div>
                      <h3 className="font-semibold text-lg">{service.name}</h3>
                      <p className="text-sm text-muted-foreground">{service.count} profissionais</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Tudo que você precisa
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: Bell, title: "Lembretes Inteligentes", desc: "SMS e notificações para você nunca perder um agendamento" },
                { icon: User, title: "Histórico Completo", desc: "Acesse todos seus agendamentos e profissionais favoritos" },
                { icon: CreditCard, title: "Pagamento Seguro", desc: "PIX, cartão ou dinheiro com proteção de dados" },
                { icon: Clock, title: "24/7 Disponível", desc: "Reserve quando quiser, funciona sempre para você" },
              ].map((feature, i) => (
                <Card key={i} className="border-0 bg-card/50 hover:shadow-lg transition-shadow">
                  <CardContent className="p-8 space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Pronto para começar?
              </h2>
              <p className="text-lg text-muted-foreground">
                Crie sua conta em segundos e encontre o profissional perfeito agora mesmo
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-12 px-8 shadow-lg">
                <Link to="/register">
                  Criar Conta Grátis
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8">
                <Link to="/">Voltar à Home</Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground pt-8 border-t border-border">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Sem cartão de crédito</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Cancelável a qualquer momento</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Suporte 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
