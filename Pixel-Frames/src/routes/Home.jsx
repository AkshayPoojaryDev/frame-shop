import React from 'react'
import FrameCard from '../components/FrameCard'
import AnimatedHero from '../components/AnimatedHero'

const demoFrames = [
  { id: 'f1', title: 'Classic Wood', price: 20, preview: '/assets/frame-wood.png', materials: ['wood', 'black'], sizes: ['A4','A3','8x10'] },
  { id: 'f2', title: 'Sleek Metal', price: 25, preview: '/assets/frame-metal.png', materials: ['metal','silver'], sizes: ['A4','A3','8x10'] },
]

export default function Home(){
  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatedHero/>
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Featured Frames</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {demoFrames.map(f => <FrameCard key={f.id} frame={f} />)}
        </div>
      </section>
    </div>
  )
}
