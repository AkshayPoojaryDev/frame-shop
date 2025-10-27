import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        <Link to="/" className="text-xl font-bold text-indigo-600">PixelFrames</Link>

        <nav className="hidden md:flex gap-6 text-sm text-gray-700 font-medium">
          <Link to="/frames" className="hover:text-indigo-600">Frames</Link>
          <Link to="/profile" className="hover:text-indigo-600">Profile</Link>
          <Link to="/cart" className="hover:text-indigo-600">Cart</Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-md px-4 pb-4">
          <Link to="/frames" className="block py-2" onClick={() => setOpen(false)}>Frames</Link>
          <Link to="/profile" className="block py-2" onClick={() => setOpen(false)}>Profile</Link>
          <Link to="/cart" className="block py-2" onClick={() => setOpen(false)}>Cart</Link>
        </div>
      )}
    </header>
  );
}
