import { BarChart3, Calendar, CreditCard, MessageSquare, Smartphone, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const FeaturesProfissional = () => {
    return (
        <section id="features" className="py-16 lg:py-24 bg-muted">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold">
                        Tudo que você precisa para{" "}
                        <span className="text-primary">
                            crescer
                        </span>
                    </h2>
                    <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
                        Uma plataforma completa com todas as ferramentas necessárias para
                        gerenciar e fazer crescer seu negócio de agendamentos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {[
                        {
                            icon: Calendar,
                            title: "Agenda Inteligente",
                            description:
                                "Sistema completo de agendamentos com sincronização Google Calendar, lembretes automáticos e controle de disponibilidade.",
                            gradient: "from-chart-1 to-chart-2",
                        },
                        {
                            icon: Users,
                            title: "Gestão de Equipe",
                            description:
                                "Controle horários, permissões e performance de cada colaborador. Visualize métricas individuais e gerencie comissões.",
                            gradient: "from-chart-2 to-chart-3",
                        },
                        {
                            icon: BarChart3,
                            title: "Analytics Detalhado",
                            description:
                                "Relatórios completos de receita, ocupação e insights para crescimento. Dashboards personalizáveis e exportação de dados.",
                            gradient: "from-chart-3 to-chart-4",
                        },
                        {
                            icon: Smartphone,
                            title: "App Mobile Completo",
                            description:
                                "Gerencie tudo pelo smartphone com aplicativo nativo para iOS e Android. Funciona offline e sincroniza automaticamente.",
                            gradient: "from-chart-4 to-chart-5",
                        },
                        {
                            icon: CreditCard,
                            title: "Pagamentos Integrados",
                            description:
                                "Aceite PIX, cartões e dinheiro. Controle financeiro completo com conciliação automática e relatórios de faturamento.",
                            gradient: "from-chart-5 to-chart-1",
                        },
                        {
                            icon: MessageSquare,
                            title: "Comunicação Automática",
                            description:
                                "WhatsApp Business integrado, SMS automático, e-mail marketing e pesquisas de satisfação automatizadas.",
                            gradient: "from-chart-1 to-chart-3",
                        },
                    ].map((feature, index) => (
                        <Card
                            key={index}
                            className="border hover:shadow-xl transition-all duration-300 hover:border-primary/50 bg-card/50"
                        >
                            <CardContent className="p-6 lg:p-8">
                                <div className="space-y-4">
                                    <div
                                        className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-lg`}
                                    >
                                        <feature.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg lg:text-xl font-semibold text-card-foreground">
                                            {feature.title}
                                        </h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeaturesProfissional
