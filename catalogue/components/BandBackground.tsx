import Image from "next/image";
import bandGlowBlue from "@/app/assets/band-glow-blue.svg";
import bandGlowOrange from "@/app/assets/band-glow-orange.svg";
import { cn } from "@/lib/utils";

// Glows and fading grid behind the dark title band of the catalogue and plugin pages.
// Glow positions follow the 1440px frame, anchored to the centre.
// The pages place the blue glow at slightly different heights: pass its top.
export function BandBackground({ blueGlowTop }: { blueGlowTop: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Image
        src={bandGlowBlue}
        alt=""
        unoptimized
        priority
        className={cn("absolute left-1/2 max-w-none", blueGlowTop)}
      />
      <Image
        src={bandGlowOrange}
        alt=""
        unoptimized
        priority
        className="absolute top-[-500px] left-[calc(50%-1100px)] max-w-none"
      />
      <div className="absolute inset-0 bg-hero-grid" />
    </div>
  );
}
