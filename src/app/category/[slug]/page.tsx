import { eq } from "drizzle-orm";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/common/footer";
import Header from "@/components/common/header";
import ProductItem from "@/components/common/product-item";
import { db } from "@/db";
import { categoryTable, productTable } from "@/db/schema";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { slug } = await params;

  const category = await db.query.categoryTable.findFirst({
    where: eq(categoryTable.slug, slug),
  });
  if (!category) return notFound();

  const products = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, category.id),
    with: { variants: true },
  });

  return (
    <>
      <Header />
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 md:py-16">
          <Link
            href="/#categorias"
            className="mb-4 inline-flex items-center gap-1 text-sm text-white/70 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> Categorias
          </Link>
          <h1 className="font-display text-5xl font-extrabold md:text-7xl">
            {category.name}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            {products.length} produtos · todos personalizáveis com a identidade
            do seu time
          </p>
        </div>
      </section>
      <main className="mx-auto w-full max-w-6xl px-5 py-12">
        {products.length === 0 ? (
          <p className="text-muted-foreground">
            Nenhum produto nesta categoria ainda.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default CategoryPage;
