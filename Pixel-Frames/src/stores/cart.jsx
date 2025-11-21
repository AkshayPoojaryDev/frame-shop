import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()
export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function addItem(it) { setItems(s => [...s, it]) }
  function removeItem(index) { setItems(s => s.filter((_, i) => i !== index)) }
  function clear() { setItems([]) }

  const total = items.reduce((sum, item) => sum + (item.price || 0), 0)

  return <CartContext.Provider value={{ items, addItem, removeItem, clear, total }}>{children}</CartContext.Provider>
}
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() { return useContext(CartContext) }
