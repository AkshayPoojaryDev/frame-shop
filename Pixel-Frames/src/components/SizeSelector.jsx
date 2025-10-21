import React from 'react'

const sizes = [
  { id:'A4', label: 'A4 • 210 x 297 mm' },
  { id:'A3', label: 'A3 • 297 x 420 mm' },
  { id:'8x10', label: '8 x 10 in' },
]

export default function SizeSelector({ value, onChange }){
  return (
    <div className="flex flex-col gap-2">
      {sizes.map(s=>(
        <label key={s.id} className={`p-2 border rounded cursor-pointer ${value===s.id ? 'ring-2 ring-indigo-500' : ''}`}>
          <input type="radio" name="size" checked={value===s.id} onChange={()=>onChange(s.id)} className="mr-2" />
          <span className="text-sm">{s.label}</span>
        </label>
      ))}
    </div>
  )
}
