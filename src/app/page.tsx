import { desc } from "drizzle-orm";
import {
  ArrowRight,
  Headset,
  MessageCircle,
  Package,
  Palette,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import SectionTitle from "@/components/common/section-title";
import { Button } from "@/components/ui/button";
import { db } from "@/db";
import { productTable } from "@/db/schema";

import { MIN_QUANTITY } from "./helpers/constantData";

const BENEFITS = [
  {
    icon: Palette,
    title: "Personalização completa",
    text: "Escudo, nome, número e as cores do seu time.",
  },
  {
    icon: Package,
    title: `A partir de ${MIN_QUANTITY} peças`,
    text: "Preço de atacado para equipes e grupos.",
  },
  {
    icon: Headset,
    title: "Consultor dedicado",
    text: "Atendimento humano do pedido à entrega.",
  },
  {
    icon: Truck,
    title: "Frete sob medida",
    text: "Calculado para a sua região no atendimento.",
  },
];

const STEPS = [
  {
    icon: ShoppingBag,
    title: "Monte seu pedido",
    text: `Escolha os produtos, cores e quantidades (mínimo de ${MIN_QUANTITY} peças por item).`,
  },
  {
    icon: MessageCircle,
    title: "Envie e aceite o termo",
    text: "Sem pagamento no site: você só confirma os itens e o endereço.",
  },
  {
    icon: Headset,
    title: "Fale com o consultor",
    text: "Em até 24h combinamos a arte, o frete e a forma de pagamento.",
  },
  {
    icon: Truck,
    title: "Produção e entrega",
    text: "Acompanhe cada etapa do pedido em “Meus pedidos”.",
  },
];

const SEGMENTS = [
  {
    image: "/imagens/fotos/uniforme-time.webp",
    title: "Times e clubes",
    text: "Uniformes de jogo, treino e viagem com a identidade do clube.",
  },
  {
    image: "/imagens/fotos/time-feminino.webp",
    title: "Escolinhas e projetos",
    text: "Kits completos para alunos, professores e comissão.",
  },
  {
    image: "/imagens/fotos/equipamentos.webp",
    title: "Equipamentos",
    text: "Bolas, acessórios e materiais de treino para a equipe.",
  },
];

const Home = async () => {
  const products = await db.query.productTable.findMany({
    with: { variants: true },
  });
  const newlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: { variants: true },
  });
  const categories = await db.query.categoryTable.findMany({
    with: {
      products: {
        columns: { id: true },
        with: { variants: { columns: { imageUrl: true }, limit: 1 } },
      },
    },
  });

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <Image
            src="/imagens/fotos/hero-time.webp"
            alt="Time reunido em campo com uniformes personalizados"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-[center_35%]"
          />
          <div className="from-ink via-ink/80 md:via-ink/60 absolute inset-0 -z-10 bg-gradient-to-t to-transparent md:bg-gradient-to-r" />
          <div className="mx-auto flex min-h-[560px] w-full max-w-6xl flex-col justify-end px-5 pt-40 pb-14 md:min-h-[620px] md:justify-center md:pt-14">
            <span className="bg-highlight text-ink mb-5 w-fit rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.18em] uppercase">
              Esporte personalizado
            </span>
            <h1 className="font-display max-w-2xl text-6xl font-extrabold text-white md:text-8xl">
              Vista o seu time com a sua identidade
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/80 md:text-lg">
              Uniformes, roupas e equipamentos esportivos personalizados para
              equipes, escolinhas e empresas — com um consultor cuidando de
              cada detalhe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 rounded-full px-7" asChild>
                <Link href="#produtos">
                  Ver produtos <ArrowRight />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/40 bg-white/10 px-7 text-white backdrop-blur hover:bg-white hover:text-ink"
                asChild
              >
                <Link href="#como-funciona">Como funciona</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="border-b">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-3">
                <span className="bg-secondary text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <benefit.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{benefit.title}</p>
                  <p className="text-muted-foreground text-xs">
                    {benefit.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-20 py-16 md:space-y-28 md:py-20">
          {/* Categorias */}
          <section
            id="categorias"
            className="mx-auto w-full max-w-6xl scroll-mt-28 px-5"
          >
            <SectionTitle eyebrow="Categorias" title="Encontre o que seu time precisa" />
            <CategorySelector
              categories={categories.map((category) => ({
                id: category.id,
                name: category.name,
                slug: category.slug,
                productCount: category.products.length,
                imageUrl:
                  category.products.find((p) => p.variants[0])?.variants[0]
                    ?.imageUrl ?? null,
              }))}
            />
          </section>

          <ProductList
            id="produtos"
            eyebrow="Destaques"
            title="Mais pedidos"
            products={products}
          />

          {/* Como funciona */}
          <section id="como-funciona" className="bg-secondary scroll-mt-28">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
              <div className="relative grid grid-cols-5 gap-3">
                <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/imagens/fotos/atleta.webp"
                    alt="Atleta com uniforme personalizado com número"
                    fill
                    sizes="(min-width: 768px) 30vw, 60vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-2 flex flex-col gap-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image
                      src="/imagens/fotos/estamparia.webp"
                      alt="Máquina de estamparia"
                      fill
                      sizes="(min-width: 768px) 20vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-ink flex flex-1 flex-col justify-center rounded-2xl p-4 text-white">
                    <p className="font-display text-highlight text-4xl font-extrabold">
                      24h
                    </p>
                    <p className="text-xs text-white/75">
                      para o consultor retornar o seu pedido
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <SectionTitle
                  eyebrow="Como funciona"
                  title="Do pedido ao uniforme pronto"
                  description="Aqui você não paga no site. Você monta o pedido e um consultor fala com você para fechar a arte, o frete e o pagamento."
                />
                <ol className="space-y-5">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="bg-primary text-primary-foreground font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-semibold">{step.title}</p>
                        <p className="text-muted-foreground text-sm">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Segmentos */}
          <section className="mx-auto w-full max-w-6xl px-5">
            <SectionTitle
              eyebrow="Para quem fazemos"
              title="Feito para quem joga junto"
            />
            <div className="grid gap-4 md:grid-cols-3">
              {SEGMENTS.map((segment) => (
                <div
                  key={segment.title}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[3/4]"
                >
                  <Image
                    src={segment.image}
                    alt={segment.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="from-ink/90 via-ink/20 absolute inset-0 bg-gradient-to-t to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-display text-3xl font-bold">
                      {segment.title}
                    </p>
                    <p className="mt-1 text-sm text-white/80">{segment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <ProductList
            eyebrow="Novidades"
            title="Chegaram agora"
            products={newlyCreatedProducts}
          />

          {/* CTA final */}
          <section className="mx-auto w-full max-w-6xl px-5">
            <div className="bg-primary relative isolate overflow-hidden rounded-3xl">
              <Image
                src="/imagens/fotos/bola-campo.webp"
                alt=""
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="-z-10 object-cover object-[center_70%] opacity-30 md:opacity-100"
              />
              <div className="from-primary via-primary/90 md:via-primary/85 absolute inset-0 -z-10 bg-gradient-to-r to-primary/60 md:to-transparent" />
              <div className="max-w-xl px-6 py-12 md:px-12 md:py-16">
                <Users className="text-highlight mb-4 h-8 w-8" />
                <h2 className="font-display text-4xl font-extrabold text-white md:text-6xl">
                  Pronto para montar o pedido do seu time?
                </h2>
                <p className="mt-4 text-white/80">
                  Escolha os produtos e envie o pedido. Nosso consultor entra
                  em contato para acertar todos os detalhes.
                </p>
                <Button
                  size="lg"
                  className="bg-highlight text-ink hover:bg-highlight/90 mt-8 h-12 rounded-full px-7"
                  asChild
                >
                  <Link href="#produtos">
                    Começar pedido <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Home;
