
let products = [
  { id: 1, name: "iPhone 15", price: 800, stock: 20 },
  { id: 2, name: "MacBook Pro", price: 2200, stock: 5 }
];

export async function getProducts() {
  return products;
}

export async function addProduct(product: any) {
  products.push({ id: Date.now(), ...product });
}
