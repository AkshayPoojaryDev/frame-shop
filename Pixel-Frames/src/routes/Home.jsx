import React from "react";
import { motion } from "framer-motion";
import FrameCard from "../components/FrameCard";
import Layout from "../components/layouts/Layout";
import AnimatedHero from "../components/AnimatedHero";

export default function Home() {
  const frames = [
    { id: "f1", title: "Classic Wood", price: 20, preview: "/assets/frame-wood.png" },
    { id: "f2", title: "Sleek Metal", price: 25, preview: "/assets/frame-metal.png" },
    { id: "f3", title: "Modern Black", price: 22, preview: "/assets/frame-wood.png" },
  ];

  return (
    <Layout>
      <AnimatedHero />

      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">Popular Frames</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {frames.map((f) => (
            <FrameCard key={f.id} frame={f} />
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Why Choose PixelFrames?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div>
            <img src="/icons/high-quality.svg" className="mx-auto mb-4 w-12" />
            <h3 className="font-semibold mb-2">Premium Quality</h3>
            <p className="text-gray-600 text-sm">Durable materials and sharp print finish.</p>
          </div>
          <div>
            <img src="/icons/preview.svg" className="mx-auto mb-4 w-12" />
            <h3 className="font-semibold mb-2">Live Preview</h3>
            <p className="text-gray-600 text-sm">See your uploaded photo inside the frame instantly.</p>
          </div>
          <div>
            <img src="/icons/shipping.svg" className="mx-auto mb-4 w-12" />
            <h3 className="font-semibold mb-2">Fast Shipping</h3>
            <p className="text-gray-600 text-sm">Delivered securely within days worldwide.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
