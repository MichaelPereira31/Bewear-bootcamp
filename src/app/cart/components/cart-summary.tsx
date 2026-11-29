import Image from "next/image";
import React from "react";

import { formatCentsToBRL } from "@/app/helpers/money";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProductImageUrl } from "@/lib/image";
import { getMaterialLabel } from "@/lib/materials";

interface CartSummaryProps {
  subtotalInCents: number;
  totalInCents: number;
  products: Array<{
    id: string;
    name: string;
    variantName: string;
    material: string;
    quantity: number;
    priceInCents: number;
    imageUrl: string;
  }>;
}

const CartSummary = ({
  subtotalInCents,
  totalInCents,
  products,
}: CartSummaryProps) => {
  return (
    <Card className="w-full lg:mb-5 ">
      <CardHeader className="pb-4 md:pb-6 lg:pb-7">
        <CardTitle className="text-lg md:text-xl lg:text-2xl">
          Resumo do pedido
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Resumo de valores */}
        <div className="space-y-3 md:space-y-4 lg:space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm md:text-base lg:text-lg">
              Subtotal
            </p>
            <p className="text-sm font-medium md:text-base lg:text-lg">
              {formatCentsToBRL(subtotalInCents)}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm md:text-base lg:text-lg">
              Frete
            </p>
            <p className="text-sm font-medium text-amber-600 md:text-base lg:text-lg">
              A combinar com o consultor
            </p>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <p className="text-base font-semibold md:text-lg lg:text-xl">
              Total estimado (sem frete)
            </p>
            <p className="text-base font-bold md:text-lg lg:text-xl">
              {formatCentsToBRL(totalInCents)}
            </p>
          </div>
        </div>

        <Separator className="my-4 md:my-6" />

        {/* Lista de produtos */}
        <div className="space-y-4 md:space-y-6 lg:space-y-7">
          <p className="text-sm font-semibold md:text-base lg:text-lg">
            Produtos ({products.length})
          </p>

          {products.map((product) => (
            <div
              className="flex items-center gap-3 md:gap-4 lg:gap-5"
              key={product.id}
            >
              {/* Imagem do produto */}
              <div className="bg-muted relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg md:h-16 md:w-16 lg:h-20 lg:w-20">
                <Image
                  src={getProductImageUrl(product.imageUrl)}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              {/* Informações do produto */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-4 lg:gap-5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold md:text-base lg:text-lg">
                      {product.name}
                    </p>
                    <p className="text-muted-foreground text-xs md:text-sm lg:text-base">
                      {product.variantName} · Tecido:{" "}
                      {getMaterialLabel(product.material)}
                    </p>
                    <div className="mt-1 flex items-center gap-2 md:hidden">
                      <span className="text-muted-foreground text-xs">
                        Qtd: {product.quantity}
                      </span>
                    </div>
                  </div>

                  {/* Preço e quantidade - Desktop */}
                  <div className="hidden md:flex md:flex-col md:items-end md:gap-1 lg:gap-2">
                    <p className="text-base font-bold lg:text-lg">
                      {formatCentsToBRL(product.priceInCents)}
                    </p>
                    <p className="text-muted-foreground text-sm lg:text-base">
                      Qtd: {product.quantity}
                    </p>
                    <p className="text-muted-foreground text-sm font-semibold lg:text-base">
                      {formatCentsToBRL(
                        product.priceInCents * product.quantity,
                      )}
                    </p>
                  </div>
                </div>

                {/* Preço - Mobile */}
                <div className="mt-2 flex items-center justify-between md:hidden">
                  <p className="text-sm font-bold">
                    {formatCentsToBRL(product.priceInCents)}
                  </p>
                  <p className="text-muted-foreground text-sm font-semibold">
                    {formatCentsToBRL(product.priceInCents * product.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </CardContent>
    </Card>
  );
};

export default CartSummary;
