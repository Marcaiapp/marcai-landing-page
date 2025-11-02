import { Calculator, Check, Crown, Minus, Plus, Users, Zap } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Separator } from "@/components/ui/separator"
import FAQ from "@/components/sections/FAQ";

const Pricing = () => {

  const [employeeCount, setEmployeeCount] = useState(0);

  const basePlan = 80.0;
  const employeePrice = 10.0;

  const totalPrice = basePlan + employeeCount * employeePrice;

  const includedFeatures = [
    "Agenda inteligente",
    "Gestão completa de clientes e histórico",
    "Sistema de agendamentos online",
    "Relatórios de performance",
    "Lembretes automáticos por email",
    "Suporte via chat",
    "Backup automático na nuvem",
    "SSL e segurança bancária",
  ];

  const adjustCount = (type: "employee", action: "increase" | "decrease") => {
    switch (type) {
      case "employee":
        if (action === "increase") {
          setEmployeeCount(employeeCount + 1);
        } else if (employeeCount > 0) {
          setEmployeeCount(employeeCount - 1);
        }
        break;
    }
  };

  return (
    <>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <header className="text-center space-y-6 mb-16">
              <Badge className="bg-primary/10 text-primary border-primary/20 mx-auto">
                <Calculator className="w-4 h-4 mr-2" />
                Plano Único e Transparente
              </Badge>

              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Um plano completo para{" "}
                <span className="text-primary">seu negócio crescer</span>
              </h1>

              <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
                Sem surpresas, sem taxas escondidas. Monte seu plano conforme suas necessidades e pague apenas pelo que usar.
              </p>
            </header>

            {/* Plan Configuration */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Base Plan */}
                <Card className="border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div className="space-y-2">
                        <CardTitle className="text-2xl flex items-center gap-2">
                          <Crown className="w-6 h-6 text-primary" />
                          <span>Marcaí Pro</span>
                        </CardTitle>
                        <CardDescription className="text-base">
                          Plano completo para proprietários
                        </CardDescription>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-3xl lg:text-4xl font-bold text-primary">R$ 80</div>
                        <div className="text-sm text-muted-foreground">/mês</div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-card-foreground">
                        Recursos Incluídos
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        {includedFeatures.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3"
                          >
                            <Check className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                            <span className="text-sm lg:text-base text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Add-ons Configuration */}
                <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-card-foreground">
                      <Plus className="w-5 h-5 text-primary" />
                      <span>Personalize seu Plano</span>
                    </CardTitle>
                    <CardDescription>
                      Adicione recursos conforme sua necessidade
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Employee Access */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-chart-2/20 rounded-lg flex items-center justify-center border border-chart-2/30 shrink-0">
                            <Users className="w-5 h-5 text-chart-2" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-card-foreground">
                              Acessos de Funcionários
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              R$ 10/mês por funcionário adicional
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => adjustCount("employee", "decrease")}
                            disabled={employeeCount === 0}
                            className="h-9 w-9 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center font-semibold text-lg">
                            {employeeCount}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => adjustCount("employee", "increase")}
                            className="h-9 w-9 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground pl-13">
                        Cada funcionário pode acessar a agenda, gerenciar seus agendamentos e visualizar relatórios básicos.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Price Summary */}
              <div className="space-y-6">
                <Card className="sticky top-24 shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-primary/20">
                  <CardHeader className="bg-primary/5 rounded-t-xl">
                    <CardTitle className="text-xl text-card-foreground">Resumo do Pedido</CardTitle>
                    <CardDescription>
                      Seu plano personalizado Marcaí
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Plano Base Marcaí Pro</span>
                        <span className="font-semibold text-card-foreground">
                          R$ {basePlan.toFixed(2)}
                        </span>
                      </div>

                      {employeeCount > 0 && (
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">
                            {employeeCount} funcionário{employeeCount > 1 ? "s" : ""}
                          </span>
                          <span className="font-semibold text-card-foreground">
                            R$ {(employeeCount * employeePrice).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-card-foreground">Total Mensal</span>
                      <span className="text-3xl font-bold text-primary">
                        R$ {totalPrice.toFixed(2)}
                      </span>
                    </div>

                    <Button
                      asChild
                      className="w-full h-12 text-base font-semibold shadow-lg bg-primary hover:bg-primary/90"
                    >
                      <Link to="/register">
                        Começar Teste Grátis
                        <Zap className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>

                    <div className="text-xs text-center text-muted-foreground space-y-1 pt-2">
                      <p>✅ 14 dias grátis para testar</p>
                      <p>✅ Cancele quando quiser</p>
                      <p>✅ Suporte incluído</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <FAQ />
      </section>
    </>
  )
}

export default Pricing
