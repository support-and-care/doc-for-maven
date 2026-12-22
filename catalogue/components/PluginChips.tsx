import { Badge } from "@/components/ui/badge";
import type { Plugin } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import securityOkDot from "@/app/assets/security-ok-dot.svg";
import securityPendingDot from "@/app/assets/security-pending-dot.svg";

// Small pieces shared by the landing page cards and the catalogue rows.

const chip = "h-auto rounded-full px-2.5 py-1 font-mono text-xs font-medium";

export function VersionChip({ version, muted = false }: { version: string; muted?: boolean }) {
  return (
    <Badge
      variant="secondary"
      className={cn(chip, "rounded-lg", muted && "text-muted-foreground")}
    >
      v{version}
    </Badge>
  );
}

const securityLabels = {
  pending: "Scan pending",
  "not-scanned": "Not scanned",
} as const;

export function SecurityChip({ status = "pending" }: { status?: Plugin["security"] }) {
  if (status === "ok") {
    return (
      <Badge className={cn(chip, "border-security-ok-line bg-security-ok text-security-ok-text")}>
        {/* 6px dot; the SVG is larger to make room for its glow. */}
        <span aria-hidden="true" className="relative size-1.5 shrink-0">
          <img
            src={securityOkDot.src}
            width={18}
            height={18}
            alt=""
            className="absolute -inset-1.5 max-w-none"
          />
        </span>
        No known CVEs
      </Badge>
    );
  }
  return (
    <Badge variant="secondary" className={cn(chip, "gap-1.5 border-border text-muted-foreground")}>
      <img src={securityPendingDot.src} width={6} height={6} alt="" aria-hidden="true" />
      {securityLabels[status]}
    </Badge>
  );
}

// The arrow at the end of a plugin card or row. The whole card is the link,
// so the arrow is only a cue: it lights up when the card is hovered or focused.
export function OpenArrow() {
  return (
    <span
      aria-hidden="true"
      className="flex h-auto w-8 shrink-0 items-center justify-center rounded-full border bg-card py-1.5 text-sm text-brand transition-colors group-hover:border-brand group-hover:bg-brand-tint group-has-focus-visible:border-brand group-has-focus-visible:bg-brand-tint"
    >
      →
    </span>
  );
}

export function RetiredTag() {
  return (
    <Badge className="h-auto rounded-md border-retired bg-retired-tint px-2 py-[3px] font-mono text-[10px] font-bold tracking-[0.6px] text-retired-text">
      ⚠ RETIRED
    </Badge>
  );
}
