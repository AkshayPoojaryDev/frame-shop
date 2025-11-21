import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Eye } from 'lucide-react'

export default function FrameCard({ frame }) {
  const nav = useNavigate()

  return (
    <div className="card-soft group overflow-hidden relative">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gray-100">
        <img
          src={frame.preview}
          alt={frame.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => nav(`/product/${frame.id}`)}
            className="bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
            title="Quick View"
          >
            <Eye size={20} />
          </button>
          <button
            className="bg-gray-900 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
            title="Add to Cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h3 className="text-lg font-serif font-medium text-gray-900 mb-1">{frame.title}</h3>
        <p className="text-gray-500 text-sm mb-3">{frame.category || 'Custom Frame'}</p>
        <div className="text-indigo-600 font-semibold">${frame.price}</div>
      </div>
    </div>
  )
}
