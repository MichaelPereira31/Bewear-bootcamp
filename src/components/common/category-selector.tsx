import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { getProductImageUrl } from "@/lib/image";

interface CategorySelectorProps {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    imageUrl?: string | null;
    productCount?: number;
  }>;
}

const CategorySelector = ({ categories }: CategorySelectorProps) => {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/category/${category.slug}`}
          className="group bg-muted relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl"
        >
          {category.imageUrl && (
            <Image
              src={getProductImageUrl(category.imageUrl)}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="from-ink/85 via-ink/30 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="relative flex w-full items-end justify-between gap-2 p-4">
            <div>
              <p className="font-display text-2xl font-bold text-white md:text-3xl">
                {category.name}
              </p>
              {category.productCount !== undefined && (
                <p className="text-xs text-white/75">
                  {category.productCount} produtos
                </p>
              )}
            </div>
            <span className="bg-highlight text-ink flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default CategorySelector;
