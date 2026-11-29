"use client";

import {
  ClipboardList,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  MenuIcon,
  Shirt,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MIN_QUANTITY } from "@/app/helpers/constantData";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Cart } from "./cart";

const NAV_LINKS = [
  { href: "/", label: "Início", icon: Home },
  { href: "/#produtos", label: "Produtos", icon: Shirt },
  { href: "/#como-funciona", label: "Personalizados", icon: Sparkles },
];

const Header = () => {
  const { data: session } = authClient.useSession();

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink px-5 py-2 text-center text-[11px] font-medium tracking-wide text-white/85 sm:text-xs">
        Pedidos a partir de {MIN_QUANTITY} peças por item · Frete e pagamento
        combinados com nosso consultor
      </div>
      <div className="border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
          <Link href={"/"} className="shrink-0" aria-label="NN Esportes - início">
            <Image
              src="/imagens/logo.png"
              alt="NN Esportes"
              width={148}
              height={85}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Button key={link.href} variant="ghost" asChild>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
            {session?.user && (
              <Button variant="ghost" asChild>
                <Link href="/my-orders">Meus pedidos</Link>
              </Button>
            )}
            {session?.user.role === "admin" && (
              <Button variant="ghost" asChild>
                <Link href="/admin/orders">Painel</Link>
              </Button>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Menu">
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent className="gap-0">
                <SheetHeader className="border-b">
                  <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
                </SheetHeader>
                <div className="p-5">
                  {session?.user ? (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <Avatar>
                          <AvatarImage
                            src={session.user.image as string | undefined}
                          />
                          <AvatarFallback className="bg-secondary text-secondary-foreground font-semibold">
                            {session.user.name?.split(" ")[0][0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <h3 className="truncate font-semibold">
                            {session.user.name}
                          </h3>
                          <span className="text-muted-foreground block truncate text-xs">
                            {session.user.email}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant={"outline"}
                        title="Sair"
                        size={"icon"}
                        onClick={() => authClient.signOut()}
                      >
                        <LogOut />
                      </Button>
                    </div>
                  ) : (
                    <div className="bg-secondary rounded-xl p-4">
                      <p className="font-semibold">Olá! Entre na sua conta</p>
                      <p className="text-muted-foreground mb-3 text-xs">
                        Para montar e acompanhar seus pedidos.
                      </p>
                      <Button className="w-full rounded-full" asChild>
                        <Link href={"/authentication"}>
                          <LogIn /> Entrar
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
                <Separator />
                <nav className="flex flex-col gap-1 p-3">
                  {NAV_LINKS.map((link) => (
                    <Button
                      key={link.href}
                      variant="ghost"
                      className="justify-start"
                      asChild
                    >
                      <Link href={link.href}>
                        <link.icon /> {link.label}
                      </Link>
                    </Button>
                  ))}
                  {session?.user && (
                    <Button variant="ghost" className="justify-start" asChild>
                      <Link href="/my-orders">
                        <ClipboardList /> Meus pedidos
                      </Link>
                    </Button>
                  )}
                  {session?.user.role === "admin" && (
                    <Button variant="ghost" className="justify-start" asChild>
                      <Link href="/admin/orders">
                        <LayoutDashboard /> Painel do consultor
                      </Link>
                    </Button>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
            <Cart />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
