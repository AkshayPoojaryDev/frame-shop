import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const nav = useNavigate()

  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={()=>nav('/')} className="text-xl font-bold">FrameShop</button>
          <nav className="hidden md:flex gap-3 text-sm text-gray-700">
            <Link to="/frames" className="hover:underline">Frames</Link>
            <Link to="/profile" className="hover:underline">Profile</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="text-sm px-3 py-2 border rounded">Cart</Link>
        </div>
      </div>
    </header>
  )
}
