import React from 'react'
import { useCart } from '../stores/cart'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/layouts/Layout'

export default function Cart(){
  const { items, clear } = useCart()
  const nav = useNavigate()
  const total = items.reduce((s,i)=>s + (i.price || 0) * (i.quantity || 1), 0)

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold">Cart</h2>
        <div className="mt-4">
          {items.length===0 ? <p>Cart is empty</p> : items.map(it=>(
            <div key={it.id} className="p-3 border rounded mb-2 flex justify-between items-center">
              <div>
                <div className="font-semibold">{it.title ?? 'Custom frame'}</div>
                <div className="text-sm text-gray-600">{it.material} • {it.size}</div>
                <div className="text-sm">{it.imageUrl ? 'Image attached' : 'No image'}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${((it.price||0) * (it.quantity||1)).toFixed(2)}</div>
                <div className="text-sm text-gray-500">Qty {it.quantity}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center">
          <div className="text-lg font-semibold">Total: ${total.toFixed(2)}</div>
          <div className="flex gap-3">
            <button className="border px-4 py-2 rounded" onClick={()=>clear()}>Clear</button>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={()=>nav('/checkout')}>Checkout</button>
          </div>
        </div>
      </div>
    </Layout>
  )
}
