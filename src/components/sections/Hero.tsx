import { Users, Briefcase, ChevronRight, ChevronLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Link } from "react-router"

const Hero = () => {
  return (
    <>
      <section className="py-10 lg:py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 lg:space-y-12">
            {/* Badge */}
            <Badge className="bg-primary/10 text-primary border-primary/20 mx-auto text-sm lg:text-lg px-4 lg:px-6 py-2 lg:py-3">
              🎉 Bem-vindo ao Marcaí
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                A plataforma completa para{" "}
                <span className="bg-linear-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  agendamentos inteligentes
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
                Marcaí simplifica a gestão de agendamentos, equipe e análise de performance em uma única plataforma.
              </p>
            </div>

            {/* User Type Selection Label */}
            <div className="space-y-6 lg:space-y-8">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Escolha seu perfil para começar
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Selection Areas */}
      <div className="grid grid-cols-2 w-full">
        {/* Client Selection Box */}
        <Link to="/cliente" className="group relative overflow-hidden flex flex-row-reverse items-center justify-center gap-6 lg:gap-8 p-8 lg:p-16 bg-gradient-to-br from-background to-card group-hover:border-primary/50 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary/5 group-hover:to-primary/10 min-h-64">
          <div className="flex flex-col items-start gap-3">
            <Users className="w-8 h-8 lg:w-10 lg:h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
            <div className="space-y-1">
              <h3 className="text-lg lg:text-2xl font-semibold text-foreground">Sou Cliente</h3>
              <p className="text-xs lg:text-sm text-muted-foreground">Agendar serviços</p>
            </div>
          </div>
          <ChevronLeft className="w-6 h-6 lg:w-8 lg:h-8 text-primary group-hover:-translate-x-2 transition-transform duration-300 shrink-0" />
        </Link>

        {/* Professional Selection Box */}
        <Link to="/profissional" className="group relative overflow-hidden flex items-center justify-center gap-6 lg:gap-8 p-8 lg:p-16 bg-linear-to-bl from-background to-card group-hover:border-primary/50 transition-all duration-300 group-hover:bg-linear-to-bl group-hover:from-primary/5 group-hover:to-primary/10 min-h-64">
          <div className="flex flex-col items-start gap-3">
            <Briefcase className="w-8 h-8 lg:w-10 lg:h-10 text-primary group-hover:scale-110 transition-transform duration-300" />
            <div className="space-y-1">
              <h3 className="text-lg lg:text-2xl font-semibold text-foreground">Sou Profissional</h3>
              <p className="text-xs lg:text-sm text-muted-foreground">Gerenciar negócio</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 lg:w-8 lg:h-8 text-primary group-hover:translate-x-2 transition-transform duration-300 shrink-0" />
        </Link>
      </div>

      {/* Trust Indicators */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-6 lg:gap-8 text-xs text-muted-foreground pt-8 border-t border-border">
            <div className="flex items-center gap-2">
              <span className="text-lg">✅</span>
              <span>Planos a partir de 0 reais</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">✅</span>
              <span>Escale conforme precisar</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">✅</span>
              <span>Suporte 24/7</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
