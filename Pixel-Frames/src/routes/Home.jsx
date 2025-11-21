import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FrameCard from "../components/FrameCard";
import Layout from "../components/layouts/Layout";
import AnimatedHero from "../components/AnimatedHero";
import CategoryList from "../components/CategoryList";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";

export default function Home() {
  const frames = [
    { id: "f1", title: "Classic Wood", price: 20, preview: "/assets/Frame1.jpg" },
    { id: "f2", title: "Sleek Metal", price: 25, preview: "/assets/Frame2.webp" },
    { id: "f3", title: "Modern Black", price: 22, preview: "/assets/Frame3.webp" },
  ];

  return (
    <Layout>
      <AnimatedHero />

      {/* Categories (Eurus Style) */}
      <CategoryList />

      {/* How It Works */}
      <HowItWorks />

      {/* Popular Frames */}
      <section className="max-w-7xl mx-auto py-24 px-6">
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

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />
    </Layout>
  );
}
