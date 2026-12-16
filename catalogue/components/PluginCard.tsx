import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type Plugin, shortName } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import securityOkDot from "@/app/assets/security-ok-dot.svg";
import securityPendingDot from "@/app/assets/security-pending-dot.svg";
import { categoryStyles } from "./categoryStyles";
import { MaintainerPill } from "./MaintainerPill";

const chip = "h-auto rounded-full px-2.5 py-1 font-mono text-xs font-medium";

export function PluginCard({ plugin }: { plugin: Plugin }) {
  const glyph = shortName(plugin.name).charAt(0).toUpperCase();
  const category = categoryStyles[plugin.category];

  return (
    <Card className="min-w-0 gap-4 rounded-2xl border p-6 shadow-card ring-0">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-[10px] font-display text-[17px] font-bold",
            category?.tint,
            category?.text,
          )}
        >
          {glyph}
        </span>
        <h3 className="min-w-0 flex-1 truncate font-mono text-sm font-bold">
          <a href={plugin.docs} className="hover:text-brand">
            {plugin.name}
          </a>
        </h3>
        <MaintainerPill maintainer={plugin.maintainer} />
      </div>

      {/* Two lines, so the cards in a row line up. */}
      <p className="h-11 overflow-hidden text-sm leading-[22px] text-subtle">{plugin.summary}</p>
      <p className="font-mono text-[11px] text-muted-foreground">Task · {plugin.task}</p>

      <div className="flex items-center gap-2 border-t pt-4">
        <Badge variant="secondary" className={cn(chip, "rounded-lg")}>
          v{plugin.version}
        </Badge>
        {plugin.security === "ok" ? (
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
        ) : (
          <Badge
            variant="secondary"
            className={cn(chip, "gap-1.5 border-border text-muted-foreground")}
          >
            <img src={securityPendingDot.src} width={6} height={6} alt="" aria-hidden="true" />
            Scan pending
          </Badge>
        )}
        <Button
          asChild
          variant="outline"
          className="ml-auto h-auto w-8 rounded-full bg-card py-1.5 text-sm text-brand hover:border-brand hover:bg-brand-tint hover:text-brand"
        >
          <a href={plugin.docs} aria-label={`Open the ${plugin.name} documentation`}>
            →
          </a>
        </Button>
      </div>
    </Card>
  );
}
