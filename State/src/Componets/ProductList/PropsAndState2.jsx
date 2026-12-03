import { useState } from "react";

export default function PropsAndState2({
  title = "iPhone 17 Pro",
  price = 1099,
  inventory = 5,
}) {
  const parsedInventory = Number(inventory);
  const safeInventory =
    Number.isFinite(parsedInventory) && parsedInventory > 0
      ? Math.floor(parsedInventory)
      : 0;

  const parsedPrice = Number(price);
  const unitPrice =
    Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;

  const isOutOfStock = safeInventory === 0;

  const [quantity, setQuantity] = useState(() => (isOutOfStock ? 0 : 1));

  function handleIncrease() {
    setQuantity((prev) => (prev < safeInventory ? prev + 1 : prev));
  }

  function handleDecrease() {
    setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function handleRemoveCart() {
    setQuantity(0);
  }

  const totalPrice = quantity * unitPrice;
  const isMaxReached = quantity >= safeInventory;
  const isMinReached = quantity <= 0;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all">
      <div>
        {/* Header */}
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isOutOfStock
                ? "bg-rose-100 text-rose-700"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {isOutOfStock ? "Out of stock" : `${safeInventory} in stock`}
          </span>
        </div>

        {/* Price & Stepper Control */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-slate-900">
              ${unitPrice.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500">
              {quantity} {quantity === 1 ? "item" : "items"} selected
            </p>
          </div>

          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={isMinReached}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-lg font-medium text-slate-700 transition hover:bg-white hover:shadow-sm active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:shadow-none"
            >
              −
            </button>

            <span className="w-9 text-center text-sm font-semibold text-slate-900">
              {quantity}
            </span>

            <button
              type="button"
              onClick={handleIncrease}
              disabled={isOutOfStock || isMaxReached}
              aria-label="Increase quantity"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-lg font-medium text-slate-700 transition hover:bg-white hover:shadow-sm active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:shadow-none"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div>
        {/* Dynamic Total Price */}
        <div className="mb-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
          <span className="text-sm font-medium text-slate-600">Subtotal</span>
          <span className="text-lg font-bold text-slate-900">
            ${totalPrice.toLocaleString()}
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={isOutOfStock || quantity === 0}
            className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </button>

          <button
            type="button"
            onClick={handleRemoveCart}
            disabled={quantity === 0}
            className="w-full rounded-xl py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}