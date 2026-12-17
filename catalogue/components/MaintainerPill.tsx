import { Badge } from "@/components/ui/badge";
import type { Maintainer } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

// core = solid Maven blue, mojohaus = soft golden tint, community = outlined.
const styles: Record<Maintainer, string> = {
  core: "border-pill-core bg-pill-core text-on-dark",
  mojohaus: "border-pill-mojohaus-line bg-pill-mojohaus text-pill-mojohaus-text",
  community: "border-border-strong bg-transparent text-foreground",
};

export function MaintainerPill({ maintainer, className }: { maintainer: Maintainer; className?: string }) {
  return (
    <Badge
      className={cn(
        "h-auto rounded-full px-2.5 py-1 font-mono text-[11px] font-medium",
        styles[maintainer] ?? styles.community,
        className,
      )}
    >
      <span className="sr-only">Maintained by </span>
      {maintainer}
    </Badge>
  );
}
