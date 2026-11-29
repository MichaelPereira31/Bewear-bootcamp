import { eq } from "drizzle-orm";
import { Headset, Palette, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatCentsToBRL } from "@/app/helpers/money";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { db } from "@/db";
import { productTable, productVariantTable } from "@/db/schema";
import { getProductImageUrl } from "@/lib/image";

import ProductActions from "../components/product-actions";
import VariantSelector from "../components/variant-selector";

interface ProductVariantPageProps {
  params: Promise<{ slug: string }>;
}

const HIGHLIGHTS = [
  { icon: Palette, text: "Personalize com escudo, nome e número" },
  { icon: Headset, text: "Consultor retorna em até 24h" },
  { icon: Truck, text: "Frete combinado para a sua região" },
];

const ProductPage = async ({ params }: ProductVariantPageProps) => {
  const { slug } = await params;

  const productVariant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      product: {
        with: {
          category: true,
          variants: true,
        },
      },
    },
  });
  if (!productVariant) notFound();

  const relatedProducts = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, productVariant.product.categoryId),
    with: { variants: true },
  });

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 py-6 md:py-10">
        <nav className="text-muted-foreground mb-6 text-xs">
          <Link href="/" className="hover:text-foreground">
            Início
          </Link>{" "}
          /{" "}
          <Link
            href={`/category/${productVariant.product.category.slug}`}
            className="hover:text-foreground"
          >
            {productVariant.product.category.name}
          </Link>{" "}
          / <span className="text-foreground">{productVariant.product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="bg-muted relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src={getProductImageUrl(productVariant.imageUrl)}
              alt={`${productVariant.product.name} - ${productVariant.name}`}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase">
                {productVariant.product.category.name}
              </p>
              <h1 className="font-display text-5xl font-extrabold md:text-6xl">
                {productVariant.product.name}
              </h1>
              <p className="text-muted-foreground text-sm">
                Cor: {productVariant.name}
              </p>
              <p className="pt-2 text-3xl font-bold">
                {formatCentsToBRL(productVariant.priceInCents)}
                <span className="text-muted-foreground text-base font-medium">
                  {" "}
                  /unidade
                </span>
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold">Cores disponíveis</p>
              <VariantSelector
                variants={productVariant.product.variants}
                selectedVariant={productVariant.slug}
              />
            </div>

            <ProductActions productVariantId={productVariant.id} />

            <ul className="bg-secondary space-y-3 rounded-2xl p-5">
              {HIGHLIGHTS.map((item) => (
                <li key={item.text} className="flex items-center gap-3 text-sm">
                  <item.icon className="text-primary h-5 w-5 shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <p className="text-sm font-semibold">Descrição</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {productVariant.product.description}
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="py-12">
        <ProductList
          eyebrow="Mesma categoria"
          title="Você também pode gostar"
          products={relatedProducts.filter(
            (product) => product.id !== productVariant.product.id,
          )}
        />
      </div>
      <Footer />
    </>
  );
};

export default ProductPage;
