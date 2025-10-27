import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Add shadow + blur when scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 md:py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent select-none"
        >
          PixelFrames
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 text-sm text-gray-700 font-medium">
          <Link
            to="/frames"
            className="hover:text-indigo-600 transition-colors"
          >
            Frames
          </Link>
          <Link
            to="/profile"
            className="hover:text-indigo-600 transition-colors"
          >
            Profile
          </Link>
          <Link
            to="/cart"
            className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
          >
            <ShoppingCart size={16} />
            Cart
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 p-2 rounded-md hover:bg-gray-100 active:scale-95 transition-transform"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden bg-white transition-all duration-300 overflow-hidden ${
          open ? "max-h-48 shadow-lg" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col text-center py-2 text-gray-700 text-sm font-medium">
          <Link
            to="/frames"
            className="py-2 hover:bg-gray-50 rounded-md"
          >
            Frames
          </Link>
          <Link
            to="/profile"
            className="py-2 hover:bg-gray-50 rounded-md"
          >
            Profile
          </Link>
          <Link
            to="/cart"
            className="py-2 flex justify-center items-center gap-1 hover:bg-gray-50 rounded-md"
          >
            <ShoppingCart size={16} />
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
