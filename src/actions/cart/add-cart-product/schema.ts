import { z } from "zod";

import { MATERIALS } from "@/lib/materials";

export const addProductToCartSchema = z.object({
  productVariantId: z.uuid(),
  quantity: z.number().int().min(1),
  material: z.enum(MATERIALS),
});

export type AddProductToCartSchema = z.infer<typeof addProductToCartSchema>;