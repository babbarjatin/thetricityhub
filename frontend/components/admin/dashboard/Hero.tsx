import HeroInfo from "./hero/HeroInfo";
import HeroSidebar from "./hero/HeroSidebar";
import HeroBackground from "./hero/HeroBackground";

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[34px]">

      {/* Animated Background */}
      <HeroBackground />

     <div
  className="
    relative
    z-10
    grid
    lg:grid-cols-[1.4fr_430px]
    gap-10
    items-start
    px-14
    pt-6
    pb-12
    min-h-[560px]
  "
>

        {/* Left Side */}
        <HeroInfo />

        {/* Right Side */}
        <HeroSidebar />

      </div>
    </section>
  );
}