"use client";

import { useState } from "react";

interface Props {
  label: string;
  name: string;
  defaultValue?: string;
}

export default function ImageUploader({
  label,
  name,
  defaultValue = "",
}: Props) {
  const [image, setImage] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);

  async function uploadImage(file: File) {
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setImage(data.url);

    setUploading(false);
  }

  return (
    <div className="space-y-2">

      <label className="font-semibold">
        {label}
      </label>

      {image && (

  <div className="relative">

    <img
      src={image}
      className="w-full h-56 object-cover rounded-2xl shadow-lg"
    />

    <div className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm shadow">

      ✔ Uploaded

    </div>

  </div>

)}

      <input
        type="hidden"
        name={name}
        value={image}
      />

      <label className="cursor-pointer">

  <div className="border-2 border-dashed border-slate-300 rounded-2xl h-52 flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition">

    <div className="text-5xl mb-3">
      📷
    </div>

    <p className="font-semibold text-slate-700">
      Click to Upload
    </p>

    <p className="text-sm text-gray-500 mt-1">
      JPG, PNG or WEBP
    </p>

  </div>

  <input
    type="file"
    accept="image/*"
    className="hidden"
    onChange={(e) => {
      if (e.target.files?.[0]) {
        uploadImage(e.target.files[0]);
      }
    }}
  />

</label>

      {uploading && (
        <p className="text-blue-600">
          <div className="bg-blue-100 text-blue-700 rounded-xl p-3 text-center">

Uploading image...

</div>
        </p>
      )}

    </div>
  );
}