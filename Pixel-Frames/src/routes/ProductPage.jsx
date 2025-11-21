import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layouts/Layout";
import FrameOptionsModal from "../components/FrameOptionsModal";
import SizeSelector from "../components/SizeSelector";
import ImageUploader from "../components/ImageUploader";
import LivePreviewCanvas from "../components/LivePreviewCanvas";
import QuantityStepper from "../components/QuantityStepper";
import { useCart } from "../stores/cart";
import { Check, ShieldCheck, Truck } from "lucide-react";

export default function ProductPage() {
  const { id } = useParams(); // In a real app, fetch data based on ID
  const { addItem } = useCart();

  const [frameType, setFrameType] = useState("Wood");
  const [size, setSize] = useState("A4");
  const [imageUrl, setImageUrl] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showOptions, setShowOptions] = useState(false);

  const frameData = {
    title: "Classic Wood Frame",
    price: 45,
    description: "Handcrafted from sustainable oak, this frame adds warmth and character to any photo. Includes museum-grade acrylic glazing.",
    materials: ["Wood", "Metal", "Black", "White"],
    sizes: ["A4", "A3", "A2", "8x10", "11x14"],
  };

  const handleAddToCart = () => {
    if (!imageUrl) {
      alert("Please upload an image to preview your frame.");
      return;
    }
    addItem({
      id: Date.now(), // simple ID gen
      title: frameData.title,
      price: frameData.price,
      frameType,
      size,
      quantity,
      image: imageUrl
    });
    alert("Added to cart!");
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* LEFT: Preview (Sticky) */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 flex items-center justify-center shadow-inner min-h-[400px] md:min-h-[600px]">
              <LivePreviewCanvas frameType={frameType} imageUrl={imageUrl} />
            </div>
            <p className="text-center text-gray-400 text-sm mt-4 flex items-center justify-center gap-2">
              <ShieldCheck size={16} /> Live Preview Mode
            </p>
          </div>

          {/* RIGHT: Details */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">{frameData.title}</h1>
              <p className="text-2xl text-indigo-600 font-medium">${frameData.price}</p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {frameData.description}
            </p>

            <div className="space-y-6 border-t border-gray-100 pt-6">
              {/* Frame Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Frame Style</label>
                <button
                  onClick={() => setShowOptions(true)}
                  className="w-full flex justify-between items-center px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-500 transition-colors text-left"
                >
                  <span className="font-medium text-gray-700">{frameType}</span>
                  <span className="text-indigo-600 text-sm font-medium">Change</span>
                </button>
              </div>

              {/* Size Selector */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Size</label>
                <SizeSelector sizes={frameData.sizes} selected={size} onSelect={setSize} />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Upload Photo</label>
                <ImageUploader setImageUrl={setImageUrl} />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Quantity</label>
                <QuantityStepper quantity={quantity} setQuantity={setQuantity} />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-gray-100">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-gray-900 text-white font-bold rounded-full shadow-lg hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Add to Cart - ${(frameData.price * quantity).toFixed(2)}
              </button>
              <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2">
                <Truck size={14} /> Free shipping on orders over $100
              </p>
            </div>
          </div>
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
