import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function AnimatedHero(){
  const nav = useNavigate()
  return (
    <section className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} className="text-4xl font-bold">Custom Photo Frames</motion.h1>
          <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.1}} className="mt-4 max-w-xl">Pick material. Choose size. Upload photo. See live preview. Fast printing and secure checkout.</motion.p>
          <div className="mt-6">
            <button onClick={()=>nav('/frames')} className="bg-white text-indigo-600 px-5 py-2 rounded-md font-medium">Shop frames</button>
          </div>
        </div>

        <motion.div initial={{scale:0.95,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.15}} className="w-full md:w-1/2">
          <div className="bg-white/10 rounded-xl p-6 flex flex-col gap-4">
            <div className="h-40 bg-white/30 rounded flex items-center justify-center text-sm">Interactive preview (demo)</div>
            <div className="flex gap-2">
              <div className="w-12 h-12 bg-white/20 rounded" />
              <div className="w-12 h-12 bg-white/20 rounded" />
              <div className="w-12 h-12 bg-white/20 rounded" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
