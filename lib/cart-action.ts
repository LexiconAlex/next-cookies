"use server";

import { CartItem } from "@/types/cart";
import { getCart } from "./cart";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const cartCookie = "cart";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
};

export async function addToCart(item: CartItem) {
  const cart = await getCart();
  const existing = cart.find((i) => i.productId === item.productId);

  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  const store = await cookies();
  store.set(cartCookie, JSON.stringify(cart), cookieOptions);
  revalidatePath("/");
  revalidatePath("/cart");
}
