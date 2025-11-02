import { ArrowRight, TrendingUp, Users, BarChart3, Lock, Zap, Calendar, MessageSquare, CreditCard, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Link } from "react-router"

export default function Profissional() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6 lg:space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-primary/10 text-primary border-primary/20 w-fit">
                    🚀 Para Proprietários e Profissionais
                  </Badge>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    Cresça seu negócio{" "}
                    <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                      com eficiência
                    </span>
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-2xl">
                    Automate agendamentos, gerencie equipe, acompanhe finanças e multiplique seus lucros com uma plataforma completa.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button asChild size="lg" className="h-12 shadow-lg">
                    <Link to="/register">
                      Começar Teste Grátis
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-12">
                    <Link to="/valores">Ver Planos</Link>
                  </Button>
                </div>

                {/* Benefits */}
                <div className="space-y-3 pt-4">
                  {[
                    "14 dias grátis, sem cartão de crédito",
                    "Aumento de 300% em eficiência operacional",
                    "Suporte dedicado 24/7 para seu negócio",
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

              {/* Right Visual - Dashboard Mockup */}
              <div className="relative h-96 lg:h-full min-h-96 hidden lg:block">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5 rounded-3xl"></div>
                <div className="relative h-full flex items-center justify-center p-6">
                  <div className="space-y-3 w-full">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <div className="text-2xl font-bold text-primary">↑ 45%</div>
                        <div className="text-xs text-muted-foreground">Receita</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                        <div className="text-2xl font-bold text-primary">92</div>
                        <div className="text-xs text-muted-foreground">Agendamentos</div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <div className="text-xs font-medium text-foreground mb-2">Taxa de ocupação</div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-4/5 rounded-full"></div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">Próximos agendamentos</span>
                        <span className="text-xs text-primary">5 hoje</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Problema */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-destructive/10 text-destructive border-destructive/20 mb-4">
                    Sem Marcaí
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4">Os desafios que você enfrenta</h3>
                </div>

                <div className="space-y-4">
                  {[
                    "Agenda de papel ou planilhas bagunçadas",
                    "Clientes ligando constantemente confirmando",
                    "Dificuldade em rastrear receita e lucro",
                    "Equipe desorganizada e sem métricas",
                    "Perda de oportunidades e receita",
                    "Sem integração entre ferramentas",
                  ].map((problem, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-xs">✕</span>
                      </div>
                      <span className="text-muted-foreground">{problem}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Solução */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                    Com Marcaí
                  </Badge>
                  <h3 className="text-3xl font-bold mb-4">A transformação que você merece</h3>
                </div>

                <div className="space-y-4">
                  {[
                    "Agenda inteligente, sincronizada automaticamente",
                    "Lembretes automáticos para clientes",
                    "Dashboard com receita em tempo real",
                    "Controle total de equipe e performance",
                    "Mais agendamentos, menos perda de vendas",
                    "Tudo integrado e sincronizado",
                  ].map((solution, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{solution}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <Badge className="bg-primary/10 text-primary border-primary/20 mx-auto">
                Ferramentas Poderosas
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Tudo que você precisa para prosperar
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Recursos profissionais para gerenciar cada aspecto do seu negócio
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Calendar,
                  title: "Agenda Inteligente",
                  desc: "Sincronização automática, bloqueios de horário, lembretes para clientes"
                },
                {
                  icon: BarChart3,
                  title: "Analytics em Tempo Real",
                  desc: "Dashboards com receita, ocupação, tendências e previsões"
                },
                {
                  icon: Users,
                  title: "Gestão de Equipe",
                  desc: "Controle de comissões, performance, permissões por membro"
                },
                {
                  icon: CreditCard,
                  title: "Pagamentos Integrados",
                  desc: "PIX, cartão, dinheiro com conciliação automática"
                },
                {
                  icon: MessageSquare,
                  title: "Comunicação Automática",
                  desc: "WhatsApp, SMS, email marketing automatizado"
                },
                {
                  icon: Lock,
                  title: "Segurança Bancária",
                  desc: "Dados criptografados, backup automático, conformidade LGPD"
                },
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

      {/* Impact Numbers */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Crescimento provado
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Números reais de nossos clientes profissionais
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { value: "+300%", label: "Produtividade" },
                { value: "+45%", label: "Receita Média" },
                { value: "98%", label: "Satisfação" },
                { value: "24/7", label: "Suporte" },
              ].map((stat, i) => (
                <Card key={i} className="border-0 bg-card/50 text-center">
                  <CardContent className="p-8 space-y-2">
                    <div className="text-4xl lg:text-5xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Funciona com o que você já usa
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Integrado com as ferramentas mais populares
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
              {["Google Calendar", "WhatsApp", "Instagram", "Gmail", "Stripe", "Plus 50+"].map((tool, i) => (
                <div key={i} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="font-medium">{tool}</span>
                </div>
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
                Está pronto para crescer?
              </h2>
              <p className="text-lg text-muted-foreground">
                Junte-se a milhares de proprietários que aumentaram sua receita com Marcaí
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-12 px-8 shadow-lg">
                <Link to="/register">
                  Começar Teste Grátis de 14 Dias
                  <TrendingUp className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8">
                <Link to="/valores">Ver Planos de Preços</Link>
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
                <span>Migração grátis de dados</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
