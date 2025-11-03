import React, { useRef } from "react";

export default function ImageUploader({ setImageUrl }) {
  const fileRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
  };

  return (
    <div>
      <h3 className="text-sm font-semibold mb-1">Upload Image</h3>
      <input
        type="file"
        accept="image/*"
        ref={fileRef}
        onChange={handleUpload}
        className="block w-full text-sm text-gray-700 border border-gray-300 rounded-md cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
      />
    </div>
  );
}
