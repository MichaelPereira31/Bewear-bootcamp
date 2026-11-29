"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, MinusIcon, PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { addProductToCart } from "@/actions/cart/add-cart-product";
import { MIN_QUANTITY } from "@/app/helpers/constantData";
import { Button } from "@/components/ui/button";
import { getUseCartQueryKey } from "@/hooks/queries/use-cart";
import { Material, MATERIAL_LABEL, MATERIALS } from "@/lib/materials";
import { cn } from "@/lib/utils";

import AddToCartButton from "./add-to-cart-button";

interface ProductActionsProps {
  productVariantId: string;
}

const ProductActions = ({ productVariantId }: ProductActionsProps) => {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [material, setMaterial] = useState<Material | null>(null);
  const router = useRouter();
  const queryClient = useQueryClient();
  const buyNowMutation = useMutation({
    mutationFn: () => {
      if (!material) throw new Error("Escolha o tecido");
      return addProductToCart({ productVariantId, quantity, material });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getUseCartQueryKey() });
      router.push("/cart/identification");
    },
    onError: () => {
      toast.error("Faça login para continuar com o pedido.");
    },
  });

  return (
    <>
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-sm font-semibold">Tecido</p>
          {!material && (
            <span className="text-primary text-xs font-medium">
              Escolha o tecido
            </span>
          )}
        </div>
        <div
          role="radiogroup"
          aria-label="Tecido"
          className="flex flex-wrap gap-2"
        >
          {MATERIALS.map((option) => {
            const selected = material === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setMaterial(option)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "hover:border-primary/50 bg-background",
                  option === "a_definir" && !selected && "border-dashed",
                )}
              >
                {MATERIAL_LABEL[option]}
              </button>
            );
          })}
        </div>
        <p className="text-muted-foreground text-xs">
          O consultor confirma o tecido e o valor final no atendimento.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold">Quantidade</p>
        <div className="flex w-[140px] items-center justify-between rounded-full border">
          <Button
            disabled={quantity <= MIN_QUANTITY}
            onClick={() =>
              setQuantity((prev) => Math.max(prev - 1, MIN_QUANTITY))
            }
            variant={"ghost"}
          >
            <MinusIcon />
          </Button>
          <span className="text-lg font-semibold">{quantity}</span>
          <Button
            onClick={() => setQuantity((prev) => prev + 1)}
            variant={"ghost"}
          >
            <PlusIcon />
          </Button>
        </div>
        <p className="text-muted-foreground text-xs">
          Pedido mínimo: {MIN_QUANTITY} unidades por item.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <AddToCartButton
          productVariantId={productVariantId}
          quantity={quantity}
          material={material}
        />

        <Button
          className="h-12 flex-1 rounded-full"
          size={"lg"}
          disabled={!material || buyNowMutation.isPending}
          onClick={() => buyNowMutation.mutate()}
        >
          {buyNowMutation.isPending && <Loader2 className="animate-spin" />}
          Comprar agora
        </Button>
      </div>
    </>
  );
};

export default ProductActions;
