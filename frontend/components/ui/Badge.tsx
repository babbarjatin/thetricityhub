
interface Props {
  text: string;
  children: React.ReactNode;
  color?: string;
}

export default function Badge({
  children,
  color = "bg-emerald-100 text-emerald-700",
}: Props) {
  return (
    <span
      className={`
      inline-flex
      rounded-full
      px-3
      py-1
      text-xs
      font-semibold
      ${color}
      `}
    >
      {children}
    </span>
  );
}


