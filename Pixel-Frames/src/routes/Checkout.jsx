import React, { useState } from 'react'
import Layout from '../components/layouts/Layout'
import { useCart } from '../stores/cart'
import { Lock, CreditCard } from 'lucide-react'

export default function Checkout() {
  const { items, total } = useCart()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleCheckout(e) {
    e.preventDefault()
    setBusy(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      alert('Redirecting to Stripe Checkout...')
    } catch (e) {
      console.error(e)
      alert('Checkout failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-12 lg:py-20">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-serif font-bold text-gray-900">Secure Checkout</h1>
          <p className="text-gray-500 mt-2 flex items-center justify-center gap-2">
            <Lock size={14} /> Encrypted connection
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Order Total</span>
              <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Including {items.length} items
            </div>
          </div>

          <form onSubmit={handleCheckout} className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
              <p className="text-xs text-gray-500 mt-2">We'll send your receipt and order updates here.</p>
            </div>

            <button
              type="submit"
              disabled={busy || items.length === 0}
              className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {busy ? (
                <span className="animate-pulse">Processing...</span>
              ) : (
                <>
                  <CreditCard size={20} /> Pay Securely
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-8 text-center">
          <img src="https://cdn.brandfolder.io/KGT2DTA4/at/rvgw5pc69nhv9wkh7rw8ckv/Powered_by_Stripe_-_blurple.svg" alt="Powered by Stripe" className="h-6 mx-auto opacity-50" />
        </div>
      </div>
    </Layout>
  )
}
