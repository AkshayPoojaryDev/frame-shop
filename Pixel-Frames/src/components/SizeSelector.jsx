import React from "react";

export default function SizeSelector({ sizes, selected, onSelect }) {
  return (
    <div>
      <h3 className="text-sm font-semibold mb-1">Select Size</h3>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => onSelect(s)}
            className={`px-4 py-2 rounded-md border text-sm ${
              selected === s ? "bg-indigo-600 text-white border-indigo-600" : "border-gray-300 text-gray-700"
            } hover:bg-indigo-50`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
