import { Cart } from "@/types/cart";
import { cookies } from "next/headers";
import { getProductById, Product } from "./products";

const cartCookie = "cart";

export async function getCart(): Promise<Cart> {
  const store = await cookies();
  const raw = store.get(cartCookie)?.value;

  if (!raw) return [];
  try {
    return JSON.parse(raw) as Cart;
  } catch {
    return [];
  }
}

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotal: number;
};

export type DetailedCart = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
};

export async function getDetailedCart(): Promise<DetailedCart> {
  const raw = await getCart();

  const lines: CartLine[] = raw
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((line): line is CartLine => line !== null);

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  return {
    lines,
    itemCount,
    subtotal,
  };
}
