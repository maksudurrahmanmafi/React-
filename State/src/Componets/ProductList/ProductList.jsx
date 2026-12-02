import PropsAndState from "./PropsAndState";

const DEFAULT_PRODUCTS = [
  { id: 1, title: "iPhone 17 Pro", price: 1099, inventory: 4 },
  { id: 2, title: "MacBook Air M4", price: 1199, inventory: 0 },
  { id: 3, title: "AirPods Pro 3", price: 249, inventory: 7 },
  { id: 4, title: "iPad Pro 13-inch", price: 1299, inventory: 3 },
];

export default function ProductList({ products = DEFAULT_PRODUCTS }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Products</h2>
        <span className="text-sm text-slate-500">
          Total: {products.length} items
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <PropsAndState
            key={product.id}
            title={product.title}
            price={product.price}
            inventory={product.inventory}
          />
        ))}
      </div>
    </section>
  );
}