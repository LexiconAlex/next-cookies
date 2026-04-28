"use client";

import { addToCart } from "@/lib/cart-action";
import { useTransition } from "react";

type Props = {
  productId: string;
};

export default function AddToCartButton({ productId }: Props) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      onClick={() =>
        startTransition(() => addToCart({ productId, quantity: 1 }))
      }
      disabled={isPending}
    >
      {isPending ? "Adding..." : "Add to cart"}
    </button>
  );
}
