import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-lg font-semibold mb-3">PixelFrames</h3>
          <p className="text-sm">
            Transform your memories into stunning wall art. Premium materials, instant preview, fast delivery.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>FAQ</li>
            <li>Returns</li>
            <li>Shipping Info</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-3 text-sm">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Facebook</a>
          </div>
        </div>
      </div>
      <div className="text-center py-4 text-xs border-t border-gray-800">
        © {new Date().getFullYear()} PixelFrames. All rights reserved.
      </div>
    </footer>
  );
}
