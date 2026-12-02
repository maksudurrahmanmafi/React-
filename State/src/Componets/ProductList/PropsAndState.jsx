import { useState } from "react";

export default function PropsAndState({ title, price, inventory }) {
  const safeInventory = Math.max(0, Number(inventory) || 0);
  const unitPrice = Math.max(0, Number(price) || 0);
  const isOutOfStock = safeInventory === 0;

  const [quantity, setQuantity] = useState(0);

  function handleAdd() {
    if (isOutOfStock) return;
    setQuantity((prev) => (prev < safeInventory ? prev + 1 : prev));
  }

  function handleDecrease() {
    setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
  }

  const isMaxReached = quantity >= safeInventory;
  const totalPrice = quantity * unitPrice;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">{title}</h3>

          {isOutOfStock ? (
            <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
              Out of stock
            </span>
          ) : (
            <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Stock: {safeInventory}
            </span>
          )}
        </div>

        <p className="mt-2 text-lg font-bold text-slate-800">
          ${unitPrice.toLocaleString()}
        </p>

        {quantity > 0 && (
          <p className="mt-1 text-xs font-medium text-slate-500">
            In Cart: {quantity} • Subtotal: ${totalPrice.toLocaleString()}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={isOutOfStock || isMaxReached}
          className="flex-1 rounded-xl bg-slate-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isOutOfStock ? "Out of Stock" : isMaxReached ? "Max Reached" : "Add"}
        </button>

        {quantity > 0 && (
          <button
            type="button"
            onClick={handleDecrease}
            aria-label={`Remove one ${title}`}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-500 *:**:active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300       "
          >
            Remove one
          </button>
        )}
      </div>
    </div>
  );
}