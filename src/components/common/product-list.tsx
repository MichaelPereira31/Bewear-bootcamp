"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

import { productTable, productVariantTable } from "@/db/schema";

import { Button } from "../ui/button";
import ProductItem from "./product-item";
import SectionTitle from "./section-title";

interface ProductsListProps {
  title: string;
  eyebrow?: string;
  id?: string;
  products: (typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  })[];
}

const INITIAL_LIMIT = 8;

const ProductList = ({ products, title, eyebrow, id }: ProductsListProps) => {
  const [showAll, setShowAll] = useState(false);
  const displayedProducts = showAll
    ? products
    : products.slice(0, INITIAL_LIMIT);

  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-28 px-5">
      <SectionTitle eyebrow={eyebrow} title={title} />

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {displayedProducts.map((product) => (
          <ProductItem product={product} key={product.id} />
        ))}
      </div>

      {products.length > INITIAL_LIMIT && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full px-8"
          >
            {showAll ? (
              <>
                Ver menos <ChevronUp />
              </>
            ) : (
              <>
                Ver todos os produtos <ChevronDown />
              </>
            )}
          </Button>
        </div>
      )}
    </section>
  );
};

export default ProductList;
