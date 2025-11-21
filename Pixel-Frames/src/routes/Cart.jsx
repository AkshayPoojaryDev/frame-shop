import React from 'react'
import { useCart } from '../stores/cart'
import { useNavigate, Link } from 'react-router-dom'
import Layout from '../components/layouts/Layout'
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Cart() {
  const { items, removeItem, clear, total } = useCart()
  const nav = useNavigate()

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-12">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl">
            <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-6">Your cart is currently empty.</p>
            <button
              onClick={() => nav('/frames')}
              className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium hover:bg-black transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={item.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-6 p-6 bg-white border border-gray-100 rounded-xl shadow-sm"
                  >
                    {/* Image */}
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      {item.image ? (
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">No Img</div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">{item.title}</h3>
                          <p className="text-gray-500 text-sm mt-1">{item.frameType} Frame • {item.size}</p>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="flex justify-between items-end mt-4">
                        <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                        <div className="font-semibold text-gray-900">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-8 rounded-2xl sticky top-24">
                <h3 className="text-xl font-serif font-bold mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => nav('/checkout')}
                  className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
                <button
                  onClick={clear}
                  className="w-full mt-4 text-gray-500 text-sm hover:text-gray-700 underline"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
