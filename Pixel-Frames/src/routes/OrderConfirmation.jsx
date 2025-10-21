import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Layout from '../components/layouts/Layout'

export default function OrderConfirmation(){
  const [params] = useSearchParams()
  const orderId = params.get('order') || params.get('session_id') || null
  const [order, setOrder] = useState(null)

  useEffect(()=>{
    if(!orderId) return
    // Replace with API call to fetch order by id/session
    setOrder({ id: orderId, status: 'Paid', total: 49.99, items: [{ title:'Classic Wood', qty:1 }] })
  },[orderId])

  if(!orderId) return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold">Order Confirmation</h2>
        <p className="mt-4">No order id found in URL.</p>
      </div>
    </Layout>
  )

  return (
    <Layout>
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold">Order #{order?.id}</h2>
        <p className="mt-2 text-sm text-gray-600">Status: <span className="font-medium">{order?.status}</span></p>

        <div className="mt-4">
          <h3 className="font-semibold">Items</h3>
          <ul className="mt-2">
            {order?.items.map((it, idx)=> <li key={idx} className="py-2 border-b">{it.title} x{it.qty}</li>)}
          </ul>
        </div>

        <div className="mt-6">
          <div className="text-lg font-semibold">Total: ${order?.total?.toFixed(2)}</div>
        </div>
      </div>
    </Layout>
  )
}
