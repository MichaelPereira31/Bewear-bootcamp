"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import { MIN_QUANTITY } from "@/app/helpers/constantData";
import { db } from "@/db";
import { cartTable, orderItemTable, orderTable } from "@/db/schema";
import { auth } from "@/lib/auth";
import { getCartTotalInCents } from "@/lib/cart";

import { FinishOrderSchema, finishOrderSchema } from "./schema";

export const finishOrder = async (data: FinishOrderSchema) => {
  const { contactPreference } = finishOrderSchema.parse(data);

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Unauthorized");
  }

  const cart = await db.query.cartTable.findFirst({
    where: eq(cartTable.userId, session.user.id),
    with: {
      shippingAddress: true,
      items: {
        with: {
          productVariant: true,
        },
      },
    },
  });
  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }
  const shippingAddress = cart.shippingAddress;
  if (!shippingAddress) {
    throw new Error("Shipping address not found");
  }
  if (cart.items.some((item) => item.quantity < MIN_QUANTITY)) {
    throw new Error(`Quantidade mínima por item é ${MIN_QUANTITY}`);
  }

  const totalPriceInCents = getCartTotalInCents(cart.items);

  const orderId = await db.transaction(async (tx) => {
    const [order] = await tx
      .insert(orderTable)
      .values({
        userId: session.user.id,
        shippingAddressId: shippingAddress.id,
        recipientName: shippingAddress.recipientName,
        street: shippingAddress.street,
        number: shippingAddress.number,
        complement: shippingAddress.complement,
        city: shippingAddress.city,
        state: shippingAddress.state,
        neighborhood: shippingAddress.neighborhood,
        zipCode: shippingAddress.zipCode,
        country: shippingAddress.country,
        phone: shippingAddress.phone,
        email: shippingAddress.email,
        cpfOrCnpj: shippingAddress.cpfOrCnpj,
        totalPriceInCents,
        contactPreference,
        termsAcceptedAt: new Date(),
      })
      .returning();
    if (!order) {
      throw new Error("Failed to create order");
    }
    await tx.insert(orderItemTable).values(
      cart.items.map((item) => ({
        orderId: order.id,
        productVariantId: item.productVariant.id,
        quantity: item.quantity,
        priceInCents: item.productVariant.priceInCents,
        material: item.material,
      })),
    );
    // cart_item é removido em cascata
    await tx.delete(cartTable).where(eq(cartTable.id, cart.id));
    return order.id;
  });

  revalidatePath("/my-orders");
  revalidatePath("/admin/orders");
  return { orderId };
};
