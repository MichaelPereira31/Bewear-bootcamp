import { z } from "zod";

import { CONTACT_PREFERENCES } from "@/lib/order-status";

export const finishOrderSchema = z.object({
  termsAccepted: z.literal(true, {
    error: "É preciso aceitar os termos para enviar o pedido",
  }),
  contactPreference: z.enum(CONTACT_PREFERENCES),
});

export type FinishOrderSchema = z.infer<typeof finishOrderSchema>;
