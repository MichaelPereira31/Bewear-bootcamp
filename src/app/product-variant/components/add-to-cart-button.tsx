"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { addProductToCart } from "@/actions/cart/add-cart-product";
import { Button } from "@/components/ui/button";
import { Material } from "@/lib/materials";

interface AddToCartButtonProps {
  productVariantId: string;
  quantity: number;
  material: Material | null;
}

const AddToCartButton = ({
  productVariantId,
  quantity,
  material,
}: AddToCartButtonProps) => {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationKey: ["add-to-cart", productVariantId, quantity, material],
    mutationFn: () => {
      if (!material) throw new Error("Escolha o tecido");
      return addProductToCart({ productVariantId, quantity, material });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
  return (
    <Button
      className="h-12 flex-1 rounded-full"
      size={"lg"}
      variant={"outline"}
      disabled={isPending || !material}
      onClick={() =>
        mutate(undefined, {
          onSuccess: () => {
            toast.success("Produto adicionado ao carrinho");
          },
          onError: () => {
            toast.error("Faça login para adicionar produtos ao carrinho.");
          },
        })
      }
    >
      {isPending && <Loader2 className="animate-spin" />}
      Adicionar ao carrinho
    </Button>
  );
};

export default AddToCartButton;
