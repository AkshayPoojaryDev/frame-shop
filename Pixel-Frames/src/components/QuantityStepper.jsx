import React from "react";

export default function QuantityStepper({ quantity, setQuantity }) {
  const increase = () => setQuantity(quantity + 1);
  const decrease = () => quantity > 1 && setQuantity(quantity - 1);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={decrease}
        className="w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-lg font-semibold"
      >
        –
      </button>
      <span className="w-8 text-center font-medium">{quantity}</span>
      <button
        onClick={increase}
        className="w-8 h-8 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-lg font-semibold"
      >
        +
      </button>
    </div>
  );
}
