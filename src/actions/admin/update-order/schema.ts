import { z } from "zod";

import { ORDER_STATUSES } from "@/lib/order-status";

export const PAYMENT_METHODS = [
  "PIX",
  "Boleto",
  "Cartão de crédito",
  "Transferência bancária",
  "Pagamento na entrega",
] as const;

export const updateOrderSchema = z.object({
  orderId: z.uuid(),
  status: z.enum(ORDER_STATUSES),
  shippingPriceInCents: z.number().int().min(0).nullable(),
  paymentMethod: z.string().trim().max(100).nullable(),
  consultantNotes: z.string().trim().max(2000).nullable(),
});

export type UpdateOrderSchema = z.infer<typeof updateOrderSchema>;
