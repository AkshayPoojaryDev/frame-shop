import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="font-semibold text-white">FrameShop</div>
          <div className="text-sm mt-2">Custom photo frames. Fast printing. Global shipping.</div>
        </div>

        <div>
          <div className="font-semibold text-white">Company</div>
          <ul className="mt-2 text-sm space-y-1">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-white">Support</div>
          <ul className="mt-2 text-sm space-y-1">
            <li>Help center</li>
            <li>Returns</li>
            <li>Shipping</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 text-sm text-gray-500 py-4 text-center">© {new Date().getFullYear()} FrameShop. All rights reserved.</div>
    </footer>
  )
}
