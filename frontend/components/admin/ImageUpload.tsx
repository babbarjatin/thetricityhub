"use client";

import { useState } from "react";

interface Props {
  label: string;
  name: string;
  defaultValue?: string;
}

export default function ImageUpload({ label, name, defaultValue = "" }: Props) {
  const [preview, setPreview] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setPreview(URL.createObjectURL(file));

    setUploading(true);

    const formData = new FormData();

    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setUploading(false);

    if (data.url) {
      setPreview(data.url);

      (document.getElementById(name) as HTMLInputElement).value = data.url;
    }
  }

  return (
    <div className="space-y-4">
      <label className="font-medium">{label}</label>

      <input type="file" accept="image/*" onChange={handleChange} />

      <input type="hidden" id={name} name={name} />

      {uploading && <p className="text-blue-600">Uploading...</p>}

      {preview && (
        <img
          src={preview}
          alt=""
          className="h-40 w-40 rounded-xl border object-cover"
        />
      )}
    </div>
  );
}
