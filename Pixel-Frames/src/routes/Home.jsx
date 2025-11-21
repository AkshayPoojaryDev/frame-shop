import React from "react";
import { motion } from "framer-motion";
import { Award, Eye, Truck, ArrowRight } from "lucide-react";
import FrameCard from "../components/FrameCard";
import Layout from "../components/layouts/Layout";
import AnimatedHero from "../components/AnimatedHero";

import CategoryList from "../components/CategoryList";

export default function Home() {
  const frames = [
    { id: "f1", title: "Classic Wood", price: 20, preview: "/assets/Frame1.jpg" },
    { id: "f2", title: "Sleek Metal", price: 25, preview: "/assets/Frame2.webp" },
    { id: "f3", title: "Modern Black", price: 22, preview: "/assets/Frame3.webp" },
  ];

  const features = [
    { icon: Award, title: "Premium Quality", desc: "Hand-selected materials for lasting beauty." },
    { icon: Eye, title: "Live Preview", desc: "Visualize your art in our frames instantly." },
    { icon: Truck, title: "Fast Shipping", desc: "Secure packaging and rapid delivery worldwide." },
  ];



  return (
    <Layout>
      <AnimatedHero />

      {/* Categories (Eurus Style) */}
      <CategoryList />

      {/* Popular Frames */}
      <section className="max-w-7xl mx-auto pb-24 px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-gray-900">Popular Collections</h2>
            <p className="text-gray-500 mt-2">Discover our most loved styles.</p>
          </div>
          <a href="/frames" className="hidden md:flex items-center gap-2 text-indigo-600 font-medium hover:gap-3 transition-all">
            View All <ArrowRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {frames.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <FrameCard frame={f} />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="/frames" className="inline-flex items-center gap-2 text-indigo-600 font-medium">
            View All <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-16">Why Choose PixelFrames?</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="bg-gray-800 p-4 rounded-full mb-6 text-indigo-400">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed max-w-xs">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
