"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { orderTable } from "@/db/schema";
import { requireAdminAction } from "@/lib/require-admin";

import { UpdateOrderSchema, updateOrderSchema } from "./schema";

export const updateOrderByConsultant = async (data: UpdateOrderSchema) => {
  await requireAdminAction();
  const { orderId, ...values } = updateOrderSchema.parse(data);

  const [order] = await db
    .update(orderTable)
    .set({
      status: values.status,
      shippingPriceInCents: values.shippingPriceInCents,
      paymentMethod: values.paymentMethod || null,
      consultantNotes: values.consultantNotes || null,
    })
    .where(eq(orderTable.id, orderId))
    .returning({ id: orderTable.id });
  if (!order) {
    throw new Error("Order not found");
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/my-orders");
  return { success: true };
};
