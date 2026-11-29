"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";

import { MIN_QUANTITY } from "@/app/helpers/constantData";
import { db } from "@/db";
import { cartItemTable } from "@/db/schema";
import { auth } from "@/lib/auth";

import {
  DecreaseProductQuantitySchema,
  decreaseProductQuantitySchema,
} from "./schema";

export const decreaseCartProductQuantity = async (
  data: DecreaseProductQuantitySchema,
) => {
  decreaseProductQuantitySchema.parse(data);

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const cartItem = await db.query.cartItemTable.findFirst({
    where: (cartItem, { eq }) => eq(cartItem.id, data.cartItemId),
    with: {
      cart: true,
    },
  });
  if (!cartItem) {
    throw new Error("Cart item not found");
  }
  if (cartItem.cart.userId !== session.user.id) {
    throw new Error("Unauthorized");
  }

  // Abaixo do mínimo o item só sai pelo botão de remover.
  if (cartItem.quantity <= MIN_QUANTITY) {
    throw new Error(`Quantidade mínima por item é ${MIN_QUANTITY}`);
  }

  await db
    .update(cartItemTable)
    .set({
      quantity: cartItem.quantity - 1,
    })
    .where(eq(cartItemTable.id, cartItem.id));
};
