import Card from "@/components/ui/Card";
interface Props {
reviews: any[];
}

export default function RecentReviews({
reviews,
}: Props) {
return ( 
<Card accent="purple">


  <h2 className="text-xl font-bold mb-6">
    ⭐ Latest Reviews
  </h2>

  <div className="space-y-4">

    {reviews.map((review) => (
      <div
        key={review.id}
        className="border rounded-xl p-4 hover:bg-slate-50 transition"
      >
        <div className="flex justify-between">

          <h3 className="font-semibold">
            {review.business.name}
          </h3>

          <span className="text-yellow-500 font-semibold">
            ⭐ {review.rating}
          </span>

        </div>

        <p className="text-sm text-gray-600 mt-2">
          {review.comment}
        </p>

        <p className="text-xs text-gray-400 mt-2">
          {new Date(review.createdAt).toLocaleDateString()}
        </p>

      </div>
    ))}

  </div>

</Card>

);
}
