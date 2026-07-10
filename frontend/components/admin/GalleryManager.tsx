"use client";

import { useState } from "react";

interface GalleryImage {
  id: number;
  image: string;
}

interface Props {
  businessId: number;
  images: GalleryImage[];
}

export default function GalleryManager({
  businessId,
  images: initialImages,
}: Props) {
  const [images, setImages] = useState(initialImages);
  const [uploading, setUploading] = useState(false);

  async function upload(file: File) {
    setUploading(true);

    const formData = new FormData();

    formData.append("file", file);
    formData.append("businessId", businessId.toString());

    const res = await fetch("/api/gallery/upload", {
      method: "POST",
      body: formData,
    });

    const image = await res.json();

    setImages([...images, image]);

    setUploading(false);
  }

  async function deleteImage(id: number) {
    await fetch("/api/gallery/delete", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    setImages(images.filter((img) => img.id !== id));
  }

  return (
    <div className="space-y-6">

      <label className="cursor-pointer">

        <div className="border-2 border-dashed rounded-2xl h-44 flex flex-col justify-center items-center hover:border-blue-500 hover:bg-blue-50 transition">

          <div className="text-5xl">📸</div>

          <div className="font-semibold mt-2">
            Upload Gallery Images
          </div>

        </div>

        <input
          hidden
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => {
            Array.from(e.target.files || []).forEach(upload);
          }}
        />

      </label>

      {uploading && (
        <div className="bg-blue-100 rounded-xl p-3 text-blue-700">
          Uploading...
        </div>
      )}

      <div className="grid md:grid-cols-4 gap-5">

        {images.map((img) => (

          <div
            key={img.id}
            className="relative"
          >

            <img
              src={img.image}
              className="rounded-xl h-48 w-full object-cover"
            />

            <button
              onClick={() => deleteImage(img.id)}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8"
            >
              ✕
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}