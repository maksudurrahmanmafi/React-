
import PropsAndState from "./PropsAndState2.jsx";
const products = [
  { id: 1, title: "iPhone", price: 1099, inventory: 5 },
  { id: 2, title: "MacBook", price: 1999, inventory: 3 },
  { id: 3, title: "iPad", price: 799, inventory: 0 },
];

export default function ProductList() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Shopify Product List
        </h1>
        <p className="text-sm text-slate-500">
          Select quantity and manage items based on available stock
        </p>
      </div>

      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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