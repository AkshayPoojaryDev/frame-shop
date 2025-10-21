import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './routes/Home'
import FramesCatalog from './routes/FramesCatalog'
import ProductPage from './routes/ProductPage'
import Cart from './routes/Cart'
import Checkout from './routes/Checkout'
import OrderConfirmation from './routes/OrderConfirmation'
import Profile from './routes/Profile'
import { CartProvider } from './stores/cart'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/frames" element={<FramesCatalog />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
