
interface Props {
  title: string;
  description: string;
}

export default function EmptyState({
  title,
  description,
}: Props) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">
      <div className="text-5xl mb-4">📭</div>

      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="text-slate-500 mt-2">
        {description}
      </p>
    </div>
  );
}

