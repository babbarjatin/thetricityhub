interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-4xl font-bold text-gray-900">{title}</h2>

      {subtitle && (
        <p className="mt-3 text-gray-600 text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}