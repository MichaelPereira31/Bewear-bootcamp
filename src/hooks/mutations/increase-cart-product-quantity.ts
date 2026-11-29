import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addProductToCart } from "@/actions/cart/add-cart-product";
import { Material } from "@/lib/materials";

import { getUseCartQueryKey } from "../queries/use-cart";

export const getUseIncrementProductQuantityQueryKey = (cartItemId: string) =>
  ["increment-cart-product-quantity", cartItemId] as const;

export const useIncrementProductQuantity = (
  cartItemId: string,
  productVariantId: string,
  material: Material,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: getUseIncrementProductQuantityQueryKey(cartItemId),
    mutationFn: () =>
      addProductToCart({ productVariantId, material, quantity: 1 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getUseCartQueryKey() });
    },
  });
};
