import { useMutation, useQueryClient } from "@tanstack/react-query";

import { finishOrder } from "@/actions/cart/finish-order";
import { FinishOrderSchema } from "@/actions/cart/finish-order/schema";

import { getUseCartQueryKey } from "../queries/use-cart";

export const getUseFinishOrderMutationKey = () => ["finish-order"];

export const useFinishOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: getUseFinishOrderMutationKey(),
    mutationFn: (data: FinishOrderSchema) => finishOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getUseCartQueryKey() });
    },
  });
};
