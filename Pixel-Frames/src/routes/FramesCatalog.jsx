import React, { useEffect, useState } from 'react'
import { Filter } from 'lucide-react'
import FrameCard from '../components/FrameCard'
import Layout from '../components/layouts/Layout'
import { motion } from 'framer-motion'

export default function FramesCatalog() {
  const [frames, setFrames] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    // Replace with real API call
    setFrames([
      { id: 'f1', title: 'Classic Wood', price: 20, preview: '/assets/Frame1.jpg', category: 'Wood' },
      { id: 'f2', title: 'Sleek Metal', price: 25, preview: '/assets/Frame2.webp', category: 'Metal' },
      { id: 'f3', title: 'Modern Slim', price: 22, preview: '/assets/Frame3.webp', category: 'Wood' },
      { id: 'f4', title: 'Ornate Gold', price: 45, preview: '/assets/Frame1.jpg', category: 'Metal' },
      { id: 'f5', title: 'Rustic Oak', price: 30, preview: '/assets/Frame2.webp', category: 'Wood' },
      { id: 'f6', title: 'Matte Black', price: 28, preview: '/assets/Frame3.webp', category: 'Metal' },
    ])
  }, [])

  const categories = ['All', 'Wood', 'Metal', 'Modern']

  const filteredFrames = activeCategory === 'All'
    ? frames
    : frames.filter(f => f.category === activeCategory)

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-gray-900">Frame Collection</h1>
            <p className="text-gray-500 mt-2">Curated styles for every home.</p>
          </div>

          {/* Filters */}
          <div className="flex gap-3 mt-6 md:mt-0 overflow-x-auto pb-2 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all border ${activeCategory === cat
                    ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredFrames.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <FrameCard frame={f} />
            </motion.div>
          ))}
        </div>

        {filteredFrames.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No frames found in this category.
          </div>
        )}
      </div>
    </Layout>
  )
}
