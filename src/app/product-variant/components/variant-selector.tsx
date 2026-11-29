import Image from "next/image";
import Link from "next/link";

import { productVariantTable } from "@/db/schema";
import { getProductImageUrl } from "@/lib/image";
import { cn } from "@/lib/utils";

interface VariantSelectorProps {
  variants: (typeof productVariantTable.$inferSelect)[];
  selectedVariant?: string;
}

const VariantSelector = ({ variants, selectedVariant }: VariantSelectorProps) => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Link
          key={variant.id}
          href={`/product-variant/${variant.slug}`}
          title={variant.name}
          className={cn(
            "bg-muted relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-colors",
            selectedVariant === variant.slug
              ? "border-primary"
              : "hover:border-primary/40 border-transparent",
          )}
        >
          <Image
            src={getProductImageUrl(variant.imageUrl)}
            alt={variant.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        </Link>
      ))}
    </div>
  );
};

export default VariantSelector;
