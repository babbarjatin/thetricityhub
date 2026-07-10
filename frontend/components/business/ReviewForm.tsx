"use client";

import { useState } from "react";

interface Props {
  businessId: number;
}

export default function ReviewForm({
  businessId,
}: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitReview(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    await fetch("/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        businessId,
        name,
        email,
        rating,
        review,
      }),
    });

    alert("Review submitted successfully!");

    setName("");
    setEmail("");
    setReview("");
    setRating(5);

    setLoading(false);
  }

  return (
    <form
      onSubmit={submitReview}
      className="bg-white rounded-2xl shadow-lg p-8 mt-16"
    >
      <h2 className="text-3xl font-bold mb-8">
        Leave a Review
      </h2>

      <div className="space-y-5">

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Email (optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          className="w-full border rounded-xl p-3"
          value={rating}
          onChange={(e) =>
            setRating(Number(e.target.value))
          }
        >
          <option value={5}>★★★★★</option>
          <option value={4}>★★★★☆</option>
          <option value={3}>★★★☆☆</option>
          <option value={2}>★★☆☆☆</option>
          <option value={1}>★☆☆☆☆</option>
        </select>

        <textarea
          className="w-full border rounded-xl p-3"
          rows={5}
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          required
        />

        <button
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>

      </div>
    </form>
  );
}