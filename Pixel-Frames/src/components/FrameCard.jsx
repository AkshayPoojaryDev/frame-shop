import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function FrameCard({frame}){
  const nav = useNavigate()
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img src={frame.preview} alt="" className="w-full h-48 object-cover rounded"/>
      <h3 className="mt-3 font-semibold">{frame.title}</h3>
      <p className="mt-1 text-gray-600">${frame.price}</p>
      <button onClick={()=>nav('/product/'+frame.id)} className="mt-auto bg-indigo-600 text-white px-4 py-2 rounded mt-4">Customize</button>
    </div>
  )
}
