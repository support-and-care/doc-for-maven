import Image from "next/image";
import eyebrowDot from "@/app/assets/eyebrow-dot.svg";
import glowBlue from "@/app/assets/glow-blue.svg";
import glowOrange from "@/app/assets/glow-orange.svg";

type HeroProps = {
  pluginCount: number;
};

// The hero is 36px taller than its content: the search card overlaps that edge.
export function Hero({ pluginCount }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-hero px-5 pt-16 pb-[108px] md:px-12 md:pt-24"
    >
      {/* Glow positions follow the 1440px frame, anchored to the centre. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={glowOrange}
          alt=""
          unoptimized
          priority
          className="absolute top-[-500px] left-[calc(50%-1140px)] max-w-none"
        />
        <Image
          src={glowBlue}
          alt=""
          unoptimized
          priority
          className="absolute top-[-122px] left-[calc(50%-60px)] max-w-none"
        />
        <div className="absolute inset-0 bg-hero-grid" />
      </div>

      <div className="relative flex flex-col items-center gap-6 text-center">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-on-dark-overlay-line bg-on-dark-overlay px-4 py-[7px] font-mono text-xs font-medium tracking-[0.24px] text-on-dark-strong">
          {/* 7px dot; the SVG is larger to make room for its glow. */}
          <span aria-hidden="true" className="relative size-[7px] shrink-0">
            <Image src={eyebrowDot} alt="" unoptimized className="absolute -inset-2.5 max-w-none" />
          </span>
          {pluginCount} curated plugins · refreshed daily by CI
        </p>
        <h1
          id="hero-title"
          className="max-w-[900px] font-display text-[clamp(40px,6vw,68px)] leading-[1.06] font-bold tracking-[-0.03em] text-on-dark"
        >
          Find the right Maven plugin for the job<span className="text-brand">.</span>
        </h1>
        <p className="max-w-[720px] text-[17px] leading-[26px] text-on-dark-secondary md:text-[19px] md:leading-[30px]">
          Search by what you want to do, not by artifact ID, then judge every plugin by
          maintainer, version and security before you adopt it.
        </p>
      </div>
    </section>
  );
}
