
export const dynamic = "force-dynamic";

async function getProductsSSR() {
  const res = await fetch("http://localhost:3000/api/products", { cache: "no-store" });
  return res.json();
}

export default async function ProductsPage() {
  const products = await getProductsSSR();

  return (
    <div>
      <h1>Products (SSR)</h1>
      {products.map((p: any) => (
        <div key={p.id}>
          <b>{p.name}</b> - ${p.price} - Stock: {p.stock}
        </div>
      ))}
    </div>
  );
}
