import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

import { Link } from "react-router";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  return (
    <>
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/Logo.png" alt="Logo" className="w-10 h-10" />

            <span className="text-2xl font-bold bg-clip-text">Marcaí</span>
          </Link>

          {/* Navegação */}
          <NavigationMenu viewport={true}>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to={"/"}>
                    Inicio
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Para clientes</NavigationMenuTrigger>

                <NavigationMenuContent>
                  <div className="grid lg:grid-cols-[.75fr_1fr] gap-4 w-[500px] h-[300px]">
                    <div className="row-span-2">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/cliente"
                          className="flex flex-col items-center justify-center h-full text-center"
                        >
                          <img src="/Logo.png" className="h-15 w-15 mb-2" />

                          <span className="font-medium">Marcaí Cliente</span>
                          <span className="text-sm text-muted-foreground">Conheça o Marcaí e o mundo do agendamento rapido.</span>
                        </Link>
                      </NavigationMenuLink>
                    </div>

                    <div className="row-span-2">
                      <NavigationMenuLink asChild>
                        <Link to="/cliente#services" className="block">
                          <div className="font-medium">Serviços</div>
                          <div className="text-sm text-muted-foreground">O que você irá encontrar no marcaí!</div>
                        </Link>
                      </NavigationMenuLink>

                      <NavigationMenuLink asChild>
                        <Link to="/cliente#how" className="block">
                          <div className="font-medium">Como funciona</div>
                          <div className="text-sm text-muted-foreground">Como simplificamos o processo de agendar seus serviços.</div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Para profissionais</NavigationMenuTrigger>

                <NavigationMenuContent>
                  <div className="grid lg:grid-cols-[.75fr_1fr] gap-4 w-[500px] h-[300px]">
                    <div className="row-span-2">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/cliente"
                          className="flex flex-col items-center justify-center h-full text-center"
                        >
                          <img src="/Logo.png" className="h-15 w-15 mb-2" />

                          <span className="font-medium">Marcaí Profissional</span>
                          <span className="text-sm text-muted-foreground">Começe já a gerir seu negócio no Marcaí.</span>
                        </Link>
                      </NavigationMenuLink>
                    </div>

                    <div className="row-span-2">
                      {/* TODO shortcuts do profissional */}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to={"/valores"}>
                    Valores
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link to={"/contato"}>
                    Contato
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <ThemeToggle />
        </div>
      </header>
    </>
  )
}