import { cn } from "@/lib/utils";

type LogoProps = {
  // "light" for the white header, "dark" for the navy footer.
  tone?: "light" | "dark";
};

export function Logo({ tone = "light" }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn("size-7 shrink-0 rounded-lg bg-mark", tone === "light" && "shadow-mark")}
      />
      <span
        className={cn(
          "font-display text-[17px] font-bold tracking-[-0.17px] whitespace-nowrap",
          tone === "light" ? "text-foreground" : "text-on-dark",
        )}
      >
        Maven Plugin Catalogue
      </span>
    </span>
  );
}
