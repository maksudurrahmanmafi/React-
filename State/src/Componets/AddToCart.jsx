import { useState } from "react";

export default function Cart() {
  const unitPrice = 1099;
  const [quantity, setQuantity] = useState(1);

  function handleIncrease() {
    setQuantity((prev) => prev + 1);
  }

  function handleDecrease() {
    setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function handleRemoveCart() {
    setQuantity(0);
  }

  const totalPrice = quantity * unitPrice;

  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-lg transition-all">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-900">Shopping Cart</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {quantity} {quantity === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Product Row */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-800">iPhone 17 Pro</h3>
          <p className="text-sm text-slate-500">
            ${unitPrice.toLocaleString()} each
          </p>
        </div>

        {/* Stepper Control */}
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={handleDecrease}
            disabled={quantity === 0}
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
            aria-label="Increase quantity"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-lg font-medium text-slate-700 transition hover:bg-white hover:shadow-sm active:scale-95"
          >
            +
          </button>
        </div>
      </div>

      {/* Total Price */}
      <div className="mb-5 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
        <span className="text-sm font-medium text-slate-600">Total Price</span>
        <span className="text-xl font-bold text-slate-900">
          ${totalPrice.toLocaleString()}
        </span>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          disabled={quantity === 0}
          className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Proceed to Checkout
        </button>

        <button
          type="button"
          onClick={handleRemoveCart}
          disabled={quantity === 0}
          className="w-full rounded-xl py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
        >
          Remove from Cart
        </button>
      </div>
    </div>
  );
}
