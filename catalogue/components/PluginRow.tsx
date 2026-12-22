import Link from "next/link";
import { type Plugin, pluginHref } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { MaintainerPill } from "./MaintainerPill";
import { OpenArrow, RetiredTag, SecurityChip, VersionChip } from "./PluginChips";

// Column widths shared by the column labels and every row.
export const listColumns = "md:grid md:grid-cols-[minmax(0,1fr)_120px_96px_150px_32px] md:items-center md:gap-6";

// One plugin in the catalogue list. Retired plugins are struck through and muted.
export function PluginRow({ plugin }: { plugin: Plugin }) {
  const retired = plugin.retired === true;

  return (
    <li
      className={cn(
        "group relative flex flex-col gap-3 border-b px-7 py-5 transition-colors last:border-b-0 hover:bg-secondary/50",
        listColumns,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            className={cn(
              "font-mono text-sm font-bold",
              retired && "text-muted-foreground line-through",
            )}
          >
            {/* The link covers the whole row, so the row is one click target. */}
            <Link
              href={pluginHref(plugin.name)}
              className="group-hover:text-brand after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
            >
              {plugin.name}
            </Link>
          </h3>
          {retired && <RetiredTag />}
        </div>
        <p className={cn("text-sm", retired ? "text-muted-foreground" : "text-subtle")}>
          {plugin.summary}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 md:contents">
        <div>
          <MaintainerPill maintainer={plugin.maintainer} className={cn(retired && "opacity-60")} />
        </div>
        <div>
          <VersionChip version={plugin.version} muted={retired} />
        </div>
        <div>
          <SecurityChip status={plugin.security} />
        </div>
        <div className="ml-auto md:ml-0">
          <OpenArrow />
        </div>
      </div>
    </li>
  );
}
