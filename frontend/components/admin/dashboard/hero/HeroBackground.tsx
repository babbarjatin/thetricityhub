export default function HeroBackground() {
  return (
    <div
      className="
      absolute
      inset-0
      overflow-hidden
      rounded-[34px]
      bg-[linear-gradient(135deg,#07142e_0%,#123b8b_55%,#2563eb_100%)]
      "
    >
      <div className="absolute inset-0 opacity-30 animate-pulse bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_40%)]" />

      <div className="absolute -bottom-28 left-0 h-72 w-[140%] rounded-[100%] bg-white/5 blur-3xl" />

      <div className="absolute right-20 top-20 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="absolute left-10 bottom-10 h-40 w-40 rounded-full bg-blue-500/10 blur-2xl" />
    </div>
  );
}