interface Props {
  reviews: {
    id: number;
    name: string;
    rating: number;
    review: string;
    createdAt: Date;
  }[];
}

export default function Reviews({
  reviews,
}: Props) {

  if (reviews.length === 0) {
    return (
      <div className="mt-20">
        <h2 className="text-3xl font-bold mb-6">
          Customer Reviews
        </h2>

        <div className="bg-white rounded-2xl p-8 shadow">
          No reviews yet.
        </div>
      </div>
    );
  }

  return (
    <div className="mt-20">

      <h2 className="text-3xl font-bold mb-8">
        Customer Reviews
      </h2>

      <div className="space-y-6">

        {reviews.map((review) => (

          <div
            key={review.id}
            className="bg-white rounded-2xl shadow p-6"
          >

            <div className="flex justify-between">

              <div>

                <h3 className="font-bold text-lg">
                  {review.name}
                </h3>

                <div className="text-yellow-500">
                  {"⭐".repeat(review.rating)}
                </div>

              </div>

              <div className="text-gray-400 text-sm">
                {new Date(review.createdAt).toLocaleDateString()}
              </div>

            </div>

            <p className="mt-4 text-gray-700">
              {review.review}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}