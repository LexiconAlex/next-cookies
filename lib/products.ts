export type Product = {
  id: string;
  name: string;
  price: number;
};

export const products: Product[] = [
  {
    id: "1",
    name: "T-shirt",
    price: 9900,
  },
  {
    id: "2",
    name: "Hoodie",
    price: 12900,
  },
  {
    id: "3",
    name: "Cap",
    price: 17900,
  },
  {
    id: "4",
    name: "Sneakers",
    price: 49900,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
