import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()
export function CartProvider({children}){
  const [items,setItems] = useState([])
  function addItem(it){ setItems(s=>[...s,it]) }
  function clear(){ setItems([]) }
  return <CartContext.Provider value={{items,addItem,clear}}>{children}</CartContext.Provider>
}
export function useCart(){ return useContext(CartContext) }
