import React from "react";

export default function LivePreviewCanvas({ frameType, imageUrl }) {
  const frameSrc =
    frameType === "Metal"
      ? "/assets/Frame2.webpo"
      : frameType === "Black"
      ? "/assets/Frame3.webp"
      : "/assets/Frame1.jpg";

  return (
    <div className="relative w-64 h-80 border-4 border-gray-200 rounded-md overflow-hidden shadow-xl bg-white">
      {imageUrl ? (
        <img src={imageUrl} alt="preview" className="w-full h-full object-cover" />
      ) : (
        <div className="flex items-center justify-center h-full text-gray-400 text-sm">
          Upload your photo to preview
        </div>
      )}
      <img
        src={frameSrc}
        alt="frame overlay"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
}
