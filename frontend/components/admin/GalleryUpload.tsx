"use client";

import { useState } from "react";

export default function GalleryUpload() {
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;

    if (!files) return;

    setUploading(true);

    const uploaded: string[] = [];

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.url) {
        uploaded.push(data.url);
      }
    }

    const all = [...images, ...uploaded];

    setImages(all);
    setUploading(false);

    const hidden = document.getElementById("gallery") as HTMLInputElement;

    hidden.value = JSON.stringify(all);
  }

  return (
    <div className="space-y-4">
      <label className="font-semibold">Gallery Images</label>

      <input multiple type="file" accept="image/*" onChange={handleChange} />

      <input type="hidden" id="gallery" name="gallery" />

      {uploading && <p className="text-blue-600">Uploading...</p>}

      <div className="grid grid-cols-3 gap-4 md:grid-cols-5">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            className="h-28 w-full rounded-lg object-cover"
            alt=""
          />
        ))}
      </div>
    </div>
  );
}
