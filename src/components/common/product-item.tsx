import Image from "next/image";
import Link from "next/link";

import { formatCentsToBRL } from "@/app/helpers/money";
import { productTable, productVariantTable } from "@/db/schema";
import { getProductImageUrl } from "@/lib/image";
import { cn } from "@/lib/utils";

interface ProductItemProps {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
  className?: string;
}

const ProductItem = ({ product, className }: ProductItemProps) => {
  const firstVariant = product.variants?.[0];
  if (!firstVariant) {
    return null;
  }
  const colorCount = product.variants.length;

  return (
    <Link
      href={`/product-variant/${firstVariant.slug}`}
      className={cn("group flex flex-col gap-3", className)}
    >
      <div className="bg-muted relative aspect-square overflow-hidden rounded-2xl">
        <Image
          src={getProductImageUrl(firstVariant.imageUrl)}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="bg-white/90 text-ink absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase shadow-sm">
          Personalizável
        </span>
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 px-1">
        <p className="truncate text-sm font-semibold group-hover:text-primary">
          {product.name}
        </p>
        <p className="text-muted-foreground line-clamp-1 text-xs">
          {product.description}
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-2">
          <p className="text-sm font-bold">
            {formatCentsToBRL(firstVariant.priceInCents)}
            <span className="text-muted-foreground text-xs font-medium">
              {" "}
              /un
            </span>
          </p>
          {colorCount > 1 && (
            <span className="text-muted-foreground text-[11px]">
              {colorCount} cores
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
