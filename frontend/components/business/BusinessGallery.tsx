import Image from "next/image";

interface Props {
  images: string[];
}

export default function BusinessGallery({ images }: Props) {
  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="mb-8 text-3xl font-bold">Photo Gallery</h2>

      {images.length === 0 ? (
        <p className="text-gray-500">No gallery images available.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative h-56 overflow-hidden rounded-xl"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                fill
                className="object-cover transition duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
