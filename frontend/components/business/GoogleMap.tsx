interface Props {
  latitude?: number | null;
  longitude?: number | null;
}

export default function GoogleMap({
  latitude,
  longitude,
}: Props) {
  if (!latitude || !longitude) {
    return (
      <div className="rounded-2xl bg-gray-100 p-8 text-center text-gray-500">
        Location not available.
      </div>
    );
  }

  return (
    <iframe
      className="w-full h-[450px] rounded-2xl border"
      loading="lazy"
      allowFullScreen
      src={`https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
    />
  );
}