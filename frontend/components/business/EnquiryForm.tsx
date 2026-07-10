
"use client";

import { useState } from "react";

interface Props {
  businessId: number;
}

export default function EnquiryForm({ businessId }: Props) {
  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        businessId,
        ...form,
      }),
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(true);

      setForm({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-12">

      <h2 className="text-3xl font-bold mb-2">
        Send Enquiry
      </h2>

      <p className="text-gray-500 mb-8">
        Interested in this business? Send your enquiry directly.
      </p>

      {success && (
        <div className="bg-green-100 border border-green-300 text-green-700 rounded-xl p-4 mb-6">
          ✅ Your enquiry has been sent successfully.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <input
          className="w-full border rounded-xl p-4"
          placeholder="Your Name"
          required
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-xl p-4"
          placeholder="Phone Number"
          required
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-xl p-4"
          placeholder="Email (Optional)"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <textarea
          rows={5}
          className="w-full border rounded-xl p-4"
          placeholder="Write your enquiry..."
          required
          value={form.message}
          onChange={(e) =>
            setForm({
              ...form,
              message: e.target.value,
            })
          }
        />

        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-xl font-semibold"
        >
          {loading ? "Sending..." : "Send Enquiry"}
        </button>
      </form>
    </div>
  );
}

