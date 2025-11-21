
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CategoryList() {
    const categories = [
        { name: "Wood Frames", count: "42 products", image: "/assets/Frame1.jpg", color: "bg-stone-100" },
        { name: "Metal Frames", count: "35 products", image: "/assets/Frame2.webp", color: "bg-orange-50" },
        { name: "Modern Styles", count: "28 products", image: "/assets/Frame3.webp", color: "bg-blue-50" },
        { name: "Vintage Collection", count: "15 products", image: "/assets/Frame1.jpg", color: "bg-rose-50" },
    ]

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((cat, i) => (
                    <motion.a
                        key={i}
                        href="/frames"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`group block relative overflow-hidden rounded-[2.5rem] ${cat.color} transition-all hover:shadow-lg`}
                    >
                        <div className="flex items-center justify-between p-6 h-32 sm:h-40 md:h-48">
                            {/* Text Content */}
                            <div className="pl-4 sm:pl-6 z-10">
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-medium text-gray-900 group-hover:translate-x-2 transition-transform duration-300">
                                    {cat.name}
                                </h3>
                                <p className="text-gray-500 text-sm sm:text-base mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                    {cat.count}
                                </p>
                            </div>

                            {/* Image Pill */}
                            <div className="relative w-32 sm:w-40 md:w-48 h-full">
                                <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-full transform rotate-12 scale-110 translate-x-8" />
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 object-cover rounded-full shadow-md group-hover:scale-110 transition-transform duration-500 rotate-0 group-hover:rotate-6"
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                    <div className="bg-white p-2 md:p-3 rounded-full shadow-lg">
                                        <ArrowRight size={20} className="text-gray-900" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    )
}
