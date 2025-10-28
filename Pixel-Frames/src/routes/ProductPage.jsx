// Already present in scaffold but full version here with SizeSelector and FrameOptionsModal wired.
import React, { useState } from 'react'
import LivePreviewCanvas from '../components/LivePreviewCanvas'
import ImageUploader from '../components/ImageUploader'
import QuantityStepper from '../components/QuantityStepper'
import { useCart } from '../stores/cart'
import { useNavigate, useParams } from 'react-router-dom'
import SizeSelector from '../components/SizeSelector'
import FrameOptionsModal from '../components/FrameOptionsModal'
import Layout from '../components/layouts/Layout'

export default function ProductPage(){
  const { id } = useParams()
  const [material,setMaterial] = useState('wood')
  const [size,setSize] = useState('A4')
  const [imageUrl,setImageUrl] = useState(null)
  const [quantity,setQuantity] = useState(1)
  const [showOptions,setShowOptions] = useState(false)
  const { addItem } = useCart()
  const nav = useNavigate()

  // demo product data; replace with API fetch by id
  const product = { id: id || 'f1', title: 'Classic Wood', basePrice: 25 }

  function handleAdd(){
    addItem({
      id: `cart-${Date.now()}`,
      productId: product.id,
      title: product.title,
      material, size, imageUrl, quantity, price: product.basePrice
    })
    nav('/cart')
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <LivePreviewCanvas frameMaterial={material} size={size} imageUrl={imageUrl}/>
            <ImageUploader onUpload={(url)=>setImageUrl(url)}/>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">{product.title}</h2>

            <div className="mt-4">
              <label className="block text-sm">Material</label>
              <div className="flex gap-2 mt-2">
                <button onClick={()=>setMaterial('wood')} className={`px-3 py-2 rounded border ${material==='wood'?'ring-2 ring-indigo-500':''}`}>Wood</button>
                <button onClick={()=>setMaterial('metal')} className={`px-3 py-2 rounded border ${material==='metal'?'ring-2 ring-indigo-500':''}`}>Metal</button>
                <button onClick={()=>setShowOptions(true)} className="px-3 py-2 rounded border">More options</button>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm">Size</label>
              <SizeSelector value={size} onChange={setSize}/>
            </div>

            <div className="mt-4">
              <label className="block text-sm">Quantity</label>
              <QuantityStepper value={quantity} onChange={setQuantity}/>                                   
            </div>

            <div className="mt-6 flex gap-3">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={handleAdd}>Add to cart</button>
              <button className="border px-4 py-2 rounded" onClick={()=>nav('/cart')}>Go to cart</button>
            </div>
          </div>
        </div>
      </div>

      <FrameOptionsModal open={showOptions} onClose={()=>setShowOptions(false)} onSelect={(opt)=>{ setMaterial(opt); setShowOptions(false) }}/>
    </Layout>
  )
}
