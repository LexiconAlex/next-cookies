import { getDetailedCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export default async function Page() {
  const { lines, subtotal, itemCount } = await getDetailedCart();

  return (
    <main className="p-4">
      <h1>
        Cart,{" "}
        {!itemCount
          ? "No items in the cart"
          : `${itemCount} product(s) the cart`}
      </h1>
      <ul>
        {lines.map((line) => (
          <li key={line.product.id}>
            <span>
              {line.product.name} x {line.quantity}
            </span>
            <br></br>
            <span>{formatPrice(line.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <span>Total price: {formatPrice(subtotal)}</span>
    </main>
  );
}
