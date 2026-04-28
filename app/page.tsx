import AddToCartButton from "@/component/add-to-cart-button";
import { formatPrice } from "@/lib/format";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main className="p-4">
      {products.map((product) => (
        <div className="py-2" key={product.id}>
          <h1>{product.name}</h1>
          <p>Price: {formatPrice(product.price)}</p>
          <AddToCartButton productId={product.id} />
        </div>
      ))}
    </main>
  );
}
