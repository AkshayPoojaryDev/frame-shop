import React, { useEffect, useRef } from 'react'

export default function LivePreviewCanvas({ frameMaterial='wood', size='A4', imageUrl }){
  const canvasRef = useRef()

  useEffect(()=>{
    const canvas = canvasRef.current
    if(!canvas) return
    const ctx = canvas.getContext('2d')
    const DPR = window.devicePixelRatio || 1
    const w = 800, h = 1000
    canvas.width = w * DPR
    canvas.height = h * DPR
    canvas.style.width = Math.min(600, w/1.8) + 'px'
    canvas.style.height = Math.min(750, h/1.8) + 'px'
    ctx.setTransform(DPR,0,0,DPR,0,0)

    // frame background
    ctx.clearRect(0,0,w,h)
    ctx.fillStyle = frameMaterial === 'wood' ? '#8B5E3C' : frameMaterial === 'metal' ? '#4B5563' : '#111827'
    ctx.fillRect(0,0,w,h)

    // inner white passthrough area (simulating mat)
    const inset = 40
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(inset, inset, w - inset*2, h - inset*2)

    if(imageUrl){
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        // cover fit inside inner area
        const iw = img.width, ih = img.height
        const areaW = w - 120, areaH = h - 120
        const areaX = 60, areaY = 60
        const ratio = Math.max(areaW/iw, areaH/ih)
        const dw = iw * ratio, dh = ih * ratio
        const dx = areaX - (dw - areaW)/2
        const dy = areaY - (dh - areaH)/2
        ctx.drawImage(img, 0,0, iw, ih, dx, dy, dw, dh)
      }
      img.src = imageUrl
    } else {
      // placeholder text
      ctx.fillStyle = '#f3f4f6'
      ctx.fillRect(60,60,w-120,h-120)
      ctx.fillStyle = '#9CA3AF'
      ctx.font = '18px sans-serif'
      ctx.fillText('Upload a photo to preview', 80, 120)
    }
  },[frameMaterial, size, imageUrl])

  return <canvas ref={canvasRef} className="w-full rounded shadow" />
}
