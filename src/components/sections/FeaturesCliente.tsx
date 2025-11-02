import { Clock, MapPin, Star, Smartphone, CreditCard, Bell } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const FeaturesCliente = () => {
    return (
        <section id="features-cliente" className="py-16 lg:py-24 bg-muted">
            <div className="container mx-auto px-4">
                <div className="text-center space-y-4 mb-12 lg:mb-16">
                    <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold">
                        Agendamentos simplificados para{" "}
                        <span className="text-primary">
                            você
                        </span>
                    </h2>
                    <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
                        Encontre e reserve seus serviços favoritos de forma rápida, fácil e segura com a plataforma Marcaí.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {[
                        {
                            icon: Clock,
                            title: "Agendamento Simplificado",
                            description:
                                "Reserve seus horários em segundos. Visualize disponibilidades em tempo real e escolha o melhor horário para você.",
                            gradient: "from-chart-1 to-chart-2",
                        },
                        {
                            icon: MapPin,
                            title: "Encontre Profissionais",
                            description:
                                "Descubra profissionais qualificados perto de você. Veja avaliações, portfólio e disponibilidade.",
                            gradient: "from-chart-2 to-chart-3",
                        },
                        {
                            icon: Bell,
                            title: "Notificações Automáticas",
                            description:
                                "Receba lembretes por SMS e email. Nunca mais perca um agendamento com notificações personalizadas.",
                            gradient: "from-chart-3 to-chart-4",
                        },
                        {
                            icon: Smartphone,
                            title: "App Mobile Completo",
                            description:
                                "Gerencie seus agendamentos no celular. Aplicativo nativo para iOS e Android com sincronização em tempo real.",
                            gradient: "from-chart-4 to-chart-5",
                        },
                        {
                            icon: CreditCard,
                            title: "Pagamentos Seguros",
                            description:
                                "Pague com segurança via PIX, cartão ou dinheiro. Seus dados são protegidos com criptografia de nível bancário.",
                            gradient: "from-chart-5 to-chart-1",
                        },
                        {
                            icon: Star,
                            title: "Histórico e Avaliações",
                            description:
                                "Acesse seu histórico completo, avalie profissionais e receba recomendações personalizadas.",
                            gradient: "from-chart-1 to-chart-3",
                        },
                    ].map((feature, index) => (
                        <Card
                            key={index}
                            className="border hover:shadow-xl transition-all duration-300 hover:border-primary/50"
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

export default FeaturesCliente
