import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold">Pixel<span className="text-indigo-400">Frames</span>.</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Premium custom framing for your cherished memories. Handcrafted with care and delivered to your door.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="font-semibold mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/frames" className="hover:text-white transition-colors">All Frames</Link></li>
            <li><Link to="/frames?category=wood" className="hover:text-white transition-colors">Wood Collection</Link></li>
            <li><Link to="/frames?category=metal" className="hover:text-white transition-colors">Metal Collection</Link></li>
            <li><Link to="/gift-cards" className="hover:text-white transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-4">Stay Updated</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and design tips.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-md text-sm w-full focus:outline-none focus:border-indigo-500"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md transition-colors">
              <Mail size={18} />
            </button>
          </div>
          <div className="flex gap-4 mt-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} PixelFrames Inc. All rights reserved.
      </div>
    </footer>
  )
}
