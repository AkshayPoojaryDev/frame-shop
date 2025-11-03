import React, { useState } from "react";
import Layout from "../components/layouts/Layout";
import FrameOptionsModal from "../components/FrameOptionsModal";
import SizeSelector from "../components/SizeSelector";
import ImageUploader from "../components/ImageUploader";
import LivePreviewCanvas from "../components/LivePreviewCanvas";
import QuantityStepper from "../components/QuantityStepper";

export default function ProductPage() {
  const [frameType, setFrameType] = useState("Wood");
  const [size, setSize] = useState("A4");
  const [imageUrl, setImageUrl] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showOptions, setShowOptions] = useState(false);

  const frameData = {
    title: "Custom Frame",
    basePrice: 20,
    materials: ["Wood", "Metal", "Black", "White"],
    sizes: ["A4", "A3", "A2"],
  };

  const handleAddToCart = () => {
    if (!imageUrl) {
      alert("Please upload an image before adding to cart.");
      return;
    }
    const total = frameData.basePrice * quantity;
    alert(`Added to cart!\nType: ${frameType}\nSize: ${size}\nQty: ${quantity}\nTotal: $${total}`);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-10 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT: Preview */}
        <div className="flex flex-col items-center justify-center">
          <LivePreviewCanvas frameType={frameType} imageUrl={imageUrl} />
          <p className="text-gray-500 text-sm mt-3">Live preview of your uploaded image</p>
        </div>

        {/* RIGHT: Controls */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{frameData.title}</h1>

          {/* Frame Type */}
          <button
            onClick={() => setShowOptions(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Choose Frame Type ({frameType})
          </button>

          {/* Size Selector */}
          <SizeSelector sizes={frameData.sizes} selected={size} onSelect={setSize} />

          {/* Image Upload */}
          <ImageUploader setImageUrl={setImageUrl} />

          {/* Quantity */}
          <div>
            <h3 className="text-sm font-semibold mb-1">Quantity</h3>
            <QuantityStepper quantity={quantity} setQuantity={setQuantity} />
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-semibold rounded-md shadow-md hover:opacity-90 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {showOptions && (
        <FrameOptionsModal
          options={frameData.materials}
          selected={frameType}
          onSelect={(val) => {
            setFrameType(val);
            setShowOptions(false);
          }}
          onClose={() => setShowOptions(false)}
        />
      )}
    </Layout>
  );
}
