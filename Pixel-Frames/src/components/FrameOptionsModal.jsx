import React from "react";
import { motion } from "framer-motion";

export default function FrameOptionsModal({ options, selected, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-6 rounded-lg w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">Choose Frame Type</h2>
        <div className="space-y-2">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onSelect(opt)}
              className={`w-full py-2 rounded-md border text-gray-700 hover:bg-indigo-50 ${
                selected === opt ? "border-indigo-600 bg-indigo-100" : "border-gray-200"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="mt-4 w-full py-2 text-sm text-gray-600 hover:text-gray-900">
          Cancel
        </button>
      </motion.div>
    </div>
  );
}
