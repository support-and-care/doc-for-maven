import Link from "next/link";
import { Card } from "@/components/ui/card";
import { type Plugin, pluginHref, shortName } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { categoryStyles } from "./categoryStyles";
import { MaintainerPill } from "./MaintainerPill";
import { OpenLink, SecurityChip, VersionChip } from "./PluginChips";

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
          <Link href={pluginHref(plugin.name)} className="hover:text-brand">
            {plugin.name}
          </Link>
        </h3>
        <MaintainerPill maintainer={plugin.maintainer} />
      </div>

      {/* Two lines, so the cards in a row line up. */}
      <p className="h-11 overflow-hidden text-sm leading-[22px] text-subtle">{plugin.summary}</p>
      <p className="font-mono text-[11px] text-muted-foreground">Task · {plugin.task}</p>

      <div className="flex items-center gap-2 border-t pt-4">
        <VersionChip version={plugin.version} />
        <SecurityChip status={plugin.security} />
        <span className="ml-auto">
          <OpenLink plugin={plugin} />
        </span>
      </div>
    </Card>
  );
}
