import React from 'react'

export default function FrameOptionsModal({ open=false, onClose, onSelect }){
  if(!open) return null
  const opts = ['wood','metal','black','white','gold']

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}/>
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative z-10">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Choose finish</h3>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {opts.map(o=>(
            <button key={o} onClick={()=>onSelect(o)} className="p-3 border rounded flex items-center gap-3">
              <div className="w-10 h-10 rounded" style={{ background: o==='wood' ? '#8B5E3C' : o==='metal' ? '#9CA3AF' : o==='gold' ? '#D4AF37' : '#111827' }} />
              <div className="text-sm">{o}</div>
            </button>
          ))}
        </div>

        <div className="mt-6 text-right">
          <button onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
        </div>
      </div>
    </div>
  )
}
