import React from 'react'

export default function ImageUploader({onUpload}){
  async function handle(e){
    const file = e.target.files[0]
    if(!file) return
    // quick client preview. Replace with Cloudinary signed upload + client-side validation.
    const url = URL.createObjectURL(file)
    onUpload(url)
  }
  return (
    <div className="mt-4">
      <label className="block text-sm">Upload photo</label>
      <input type="file" accept="image/*" onChange={handle} className="mt-2"/>
      <p className="text-xs text-gray-500 mt-2">For production use signed direct upload to Cloudinary and server-side validation.</p>
    </div>
  )
}
