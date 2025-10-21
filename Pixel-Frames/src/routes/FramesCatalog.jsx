import React, { useEffect, useState } from 'react'
import FrameCard from '../components/FrameCard'
import Layout from '../components/layouts/Layout'

export default function FramesCatalog(){
  const [frames, setFrames] = useState([])

  useEffect(()=>{
    // Replace with real API call
    setFrames([
      { id: 'f1', title: 'Classic Wood', price: 20, preview: '/assets/frame-wood.png', materials: ['wood','black'], sizes: ['A4','A3','8x10'] },
      { id: 'f2', title: 'Sleek Metal', price: 25, preview: '/assets/frame-metal.png', materials: ['metal','silver'], sizes: ['A4','A3','8x10'] },
      { id: 'f3', title: 'Modern Slim', price: 22, preview: '/assets/frame-wood.png', materials: ['wood','white'], sizes: ['A4','8x10'] },
    ])
  },[])

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">All Frames</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {frames.map(f => <FrameCard key={f.id} frame={f} />)}
        </div>
      </div>
    </Layout>
  )
}
