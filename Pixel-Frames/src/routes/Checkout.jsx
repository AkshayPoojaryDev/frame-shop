import React, { useState } from 'react'
import Layout from '../components/layouts/Layout'
import { useCart } from '../stores/cart'

export default function Checkout(){
  const { items } = useCart()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleCheckout(){
    setBusy(true)
    try {
      // Call server to create Stripe session. Replace with real API call:
      // const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/checkout/create-session`, { method:'POST', body: JSON.stringify({ items, email })})
      // const { url } = await res.json()
      // window.location.href = url
      alert('Stub: implement server-side checkout.create-session and redirect to Stripe Checkout.')
    } catch(e){
      console.error(e)
      alert('Checkout failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold">Checkout</h2>
        <p className="mt-4">Enter email for order receipt. Sign-in will be offered during payment if required.</p>

        <div className="mt-4">
          <label className="block text-sm">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 p-2 border rounded w-full" />
        </div>

        <div className="mt-6 flex justify-end">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded" disabled={busy||items.length===0||!email} onClick={handleCheckout}>
            {busy ? 'Processing...' : `Pay (${items.length} items)`}
          </button>
        </div>
      </div>
    </Layout>
  )
}
