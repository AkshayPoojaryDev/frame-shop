import React from 'react'

export default function QuantityStepper({ value=1, onChange }){
  return (
    <div className="inline-flex items-center border rounded">
      <button type="button" onClick={()=>onChange(Math.max(1, value-1))} className="px-3">-</button>
      <div className="px-4">{value}</div>
      <button type="button" onClick={()=>onChange(value+1)} className="px-3">+</button>
    </div>
  )
}
