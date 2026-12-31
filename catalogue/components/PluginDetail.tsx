import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import avoidWhenDot from "@/app/assets/avoid-when-dot.svg";
import securityOkIndicator from "@/app/assets/security-ok-indicator.svg";
import securityPendingDot from "@/app/assets/security-pending-dot.svg";
import useWhenDot from "@/app/assets/use-when-dot.svg";
import {
  type Alternative,
  CATEGORIES,
  organizationOf,
  PERSONAS,
  type Plugin,
  pluginHref,
} from "@/lib/catalogue";
import { links } from "@/lib/links";
import { pomSnippet } from "@/lib/quickstart";
import { cn } from "@/lib/utils";
import { BandBackground } from "./BandBackground";
import { MaintainerPill } from "./MaintainerPill";
import { RetiredTag } from "./PluginChips";
import { QuickstartTabs } from "./QuickstartTabs";

const sectionTitle = "font-display text-[26px] font-bold tracking-[-0.52px]";
const card = "rounded-2xl border shadow-card ring-0";
const bandLabel = "font-mono text-[11px] font-medium tracking-[0.88px] text-on-dark-muted";
const bandChip =
  "rounded-full border border-white/20 bg-white/5 px-3 py-[5px] font-mono text-xs text-on-dark-strong";

// "https://www.mojohaus.org/versions/" -> "mojohaus.org/versions/"
function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
}

// "2026-03-02" -> "Mar 2026"
function formatMonth(date: string | Date): string {
  const value = typeof date === "string" ? new Date(`${date}T00:00:00Z`) : date;
  return value.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

function isoDate(date: string | Date): string {
  return typeof date === "string" ? date : date.toISOString().slice(0, 10);
}

type PluginDetailProps = {
  plugin: Plugin;
  // All plugins of the catalogue, to resolve related plugins and alternatives.
  plugins: Plugin[];
};

export function PluginDetail({ plugin, plugins }: PluginDetailProps) {
  const byName = new Map(plugins.map((other) => [other.name, other]));
  const category = CATEGORIES.find((item) => item.id === plugin.category);
  const personas = PERSONAS.filter((persona) => plugin.personas?.includes(persona.id));
  const related = (plugin.related ?? []).flatMap((name) => byName.get(name) ?? []);
  const useWhen = plugin.useWhen ?? [];
  const avoidWhen = plugin.avoidWhen ?? [];

  return (
    <>
      {/* Title band */}
      <section
        aria-labelledby="plugin-title"
        className="relative flex flex-col items-start gap-4 overflow-hidden bg-band px-5 pt-12 pb-[52px] md:px-20"
      >
        <BandBackground blueGlowTop="top-[-240px]" />

        <nav aria-label="Breadcrumb" className="relative">
          <ol className="flex flex-wrap items-center gap-x-3 font-mono text-xs font-medium tracking-[0.24px] text-on-dark-secondary">
            <li>
              <Link href="/plugins" className="hover:text-on-dark hover:underline">
                Catalog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>{category?.label}</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-brand-secondary">
              {plugin.name}
            </li>
          </ol>
        </nav>

        <div className="relative flex flex-wrap items-center gap-4">
          <h1
            id="plugin-title"
            className={cn(
              "font-mono text-[28px] font-bold tracking-[-0.03em] break-all text-on-dark md:text-[46px]",
              plugin.retired && "line-through decoration-2",
            )}
          >
            {plugin.name}
          </h1>
          <MaintainerPill
            maintainer={plugin.maintainer}
            // On the dark band: a light edge for core, light text for the outlined community pill.
            className={cn(
              plugin.maintainer === "core" && "border-white/30",
              plugin.maintainer === "community" && "border-white/30 text-on-dark",
            )}
          />
          {plugin.retired && <RetiredTag />}
        </div>

        <p className="relative max-w-[900px] text-[17px] leading-[28px] text-on-dark-secondary md:text-[19px] md:leading-[30px]">
          {plugin.description ?? plugin.summary}
        </p>

        <dl className="relative flex flex-wrap items-center gap-x-2 gap-y-3">
          <BandGroup label="Task">
            <span className={bandChip}>{plugin.task}</span>
          </BandGroup>
          {category && (
            <BandGroup label="Category">
              <span className={bandChip}>{category.label}</span>
            </BandGroup>
          )}
          {personas.length > 0 && (
            <BandGroup label="For">
              {personas.map((persona) => (
                <span key={persona.id} className={bandChip}>
                  {persona.label}
                </span>
              ))}
            </BandGroup>
          )}
        </dl>
      </section>

      <div className="flex flex-col gap-14 px-5 pt-14 pb-24 md:px-20 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-12">
          {(useWhen.length > 0 || avoidWhen.length > 0) && (
            <Section title="When to use">
              <div className="grid gap-4 md:grid-cols-2">
                {useWhen.length > 0 && (
                  <Card className={cn(card, "gap-3 p-6")}>
                    <UsageLabel tone="use">USE IT WHEN</UsageLabel>
                    <ul className="flex flex-col gap-3 text-sm leading-[22px] text-subtle">
                      {useWhen.map((text) => (
                        <li key={text}>
                          <span aria-hidden="true">–&nbsp;&nbsp;</span>
                          {text}
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
                {avoidWhen.length > 0 && (
                  <Card className={cn(card, "gap-3 p-6")}>
                    <UsageLabel tone="avoid">REACH FOR SOMETHING ELSE WHEN</UsageLabel>
                    <ul className="flex flex-col gap-3 text-sm leading-[22px] text-subtle">
                      {avoidWhen.map((alternative) => (
                        <li key={alternative.text}>
                          <span aria-hidden="true">–&nbsp;&nbsp;</span>
                          <AlternativeText alternative={alternative} inCatalogue={byName} />
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            </Section>
          )}

          <Section title="Links">
            <div className="grid gap-4 md:grid-cols-2">
              <LinkCard title="Documentation" href={plugin.docs} />
              <LinkCard title="Source" href={plugin.source} />
              {plugin.issues && <LinkCard title="Issues" href={plugin.issues} />}
              {plugin.guides && plugin.guides.length > 0 && (
                <Card className={cn(card, "gap-2 px-[22px] py-5")}>
                  <p className="flex items-center justify-between text-[15px] font-semibold">
                    Guides
                    <span aria-hidden="true" className="text-brand">
                      ↗
                    </span>
                  </p>
                  <p className="text-[13px] leading-5 text-subtle">
                    {plugin.guides.map((guide, index) => (
                      <span key={guide.url}>
                        {index > 0 && " · "}
                        <a href={guide.url} className="hover:text-brand hover:underline">
                          {guide.title}
                        </a>
                      </span>
                    ))}
                  </p>
                </Card>
              )}
            </div>
          </Section>

          {plugin.quickstart && (
            <Section title="Quickstart">
              <QuickstartTabs pom={pomSnippet(plugin)} command={plugin.quickstart.command} />
              <p className="text-sm leading-[22px] text-subtle">
                Then run{" "}
                <code className="px-1 font-mono font-medium text-foreground">
                  {plugin.quickstart.command}
                </code>
                {plugin.quickstart.note ? ` — ${plugin.quickstart.note}` : "."}
              </p>
            </Section>
          )}

          {related.length > 0 && (
            <Section title="Related plugins">
              <ul className="grid gap-4 md:grid-cols-3">
                {related.map((other) => (
                  <li key={other.name} className="flex">
                    <Link
                      href={pluginHref(other.name)}
                      className={cn(
                        card,
                        "flex w-full flex-col gap-2 bg-card p-5 text-[13px] transition-colors hover:border-brand",
                      )}
                    >
                      <span className="font-mono font-bold">{other.name}</span>
                      <span className="leading-5 text-subtle">{other.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>

        <aside
          aria-label="Plugin facts"
          className="flex w-full shrink-0 flex-col gap-3.5 lg:sticky lg:top-6 lg:w-[360px]"
        >
          <Card className={cn(card, "gap-0 px-6 pt-2.5 pb-5")}>
            <dl>
              <Fact label="VERSION" source="auto · Maven Central">
                <span className="font-mono text-[22px] font-bold">{plugin.version}</span>
              </Fact>
              {plugin.released && (
                <Fact label="RELEASE DATE" source="auto · Maven Central">
                  <time dateTime={isoDate(plugin.released)} className="text-base font-semibold">
                    {formatMonth(plugin.released)}
                  </time>
                </Fact>
              )}
              <Fact label="SECURITY" source="auto · Dependency-Track">
                <SecurityStatus plugin={plugin} />
              </Fact>
              <Fact label="MAINTAINED BY" curated>
                <span className="flex flex-col items-start gap-2">
                  <MaintainerPill maintainer={plugin.maintainer} />
                  <span className="text-[15px] font-medium">{organizationOf(plugin)}</span>
                </span>
              </Fact>
              <Fact label="COORDINATES" curated last>
                <span className="block font-mono text-xs leading-[18px] break-all text-subtle">
                  {plugin.groupId}:
                  <br />
                  {plugin.name}
                </span>
              </Fact>
            </dl>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              dashed = written by CI on each refresh · solid = hand-curated
            </p>
          </Card>
          <a
            href={links.editPlugins}
            className="pt-1 text-xs font-semibold text-brand underline hover:no-underline"
          >
            Edit data/plugins.yaml ↗
          </a>
        </aside>
      </div>
    </>
  );
}

function BandGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2 pr-2.5">
      <dt className={bandLabel}>{label}</dt>
      <dd className="contents">{children}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className={sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function UsageLabel({ tone, children }: { tone: "use" | "avoid"; children: ReactNode }) {
  const use = tone === "use";
  return (
    <Badge
      className={cn(
        "h-auto gap-[7px] rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.8px]",
        use
          ? "border-security-ok-line bg-security-ok text-security-ok-text"
          : "border-retired bg-retired-tint text-retired-text",
      )}
    >
      <Image src={use ? useWhenDot : avoidWhenDot} alt="" unoptimized aria-hidden="true" />
      {children}
    </Badge>
  );
}

// "You publish a plain library JAR → maven-jar-plugin."
// The alternative links to its page when it is in the catalogue.
function AlternativeText({
  alternative,
  inCatalogue,
}: {
  alternative: Alternative;
  inCatalogue: Map<string, Plugin>;
}) {
  if (!alternative.use) return <>{alternative.text}.</>;
  const target = inCatalogue.get(alternative.use);
  return (
    <>
      {alternative.text} →{" "}
      <strong className="font-semibold text-foreground">
        {target ? (
          <Link href={pluginHref(target.name)} className="hover:text-brand hover:underline">
            {alternative.use}
          </Link>
        ) : (
          alternative.use
        )}
        .
      </strong>
    </>
  );
}

function LinkCard({ title, href }: { title: string; href: string }) {
  return (
    <a
      href={href}
      className={cn(
        card,
        "flex flex-col gap-2 bg-card px-[22px] py-5 transition-colors hover:border-brand",
      )}
    >
      <span className="flex items-center justify-between text-[15px] font-semibold">
        {title}
        <span aria-hidden="true" className="text-brand">
          ↗
        </span>
      </span>
      <span className="font-mono text-[13px] leading-5 break-all text-subtle">
        {displayUrl(href)}
      </span>
    </a>
  );
}

// One row of the facts panel. The tag says where the value comes from:
// dashed = written by CI, solid = hand-curated in the YAML.
function Fact({
  label,
  source = "curated · YAML",
  curated = false,
  last = false,
  children,
}: {
  label: string;
  source?: string;
  curated?: boolean;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2.5 py-4", !last && "border-b")}>
      <dt className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-medium tracking-[1.1px] text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "rounded-md border border-border-strong px-2 py-[3px] font-mono text-[10px] font-medium",
            curated
              ? "bg-secondary text-subtle"
              : "border-dashed bg-card text-muted-foreground",
          )}
        >
          {source}
        </span>
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

const pendingLabels = {
  pending: "Scan pending",
  "not-scanned": "Not scanned",
} as const;

function SecurityStatus({ plugin }: { plugin: Plugin }) {
  const status = plugin.security ?? "pending";
  return (
    <span className="flex flex-col items-start gap-1.5">
      {status === "ok" ? (
        <span className="flex items-center gap-2 text-base font-semibold text-security-ok-text">
          {/* 8px dot; the SVG is larger to make room for its glow. */}
          <span aria-hidden="true" className="relative size-2 shrink-0">
            <Image
              src={securityOkIndicator}
              alt=""
              unoptimized
              className="absolute -inset-2 max-w-none"
            />
          </span>
          No known CVEs
        </span>
      ) : (
        <span className="flex items-center gap-2 text-base font-semibold text-muted-foreground">
          <Image src={securityPendingDot} alt="" unoptimized aria-hidden="true" />
          {pendingLabels[status]}
        </span>
      )}
      {plugin.securityReport && (
        <a
          href={plugin.securityReport}
          className="text-[13px] font-semibold text-brand underline hover:no-underline"
        >
          Open Dependency-Track report →
        </a>
      )}
    </span>
  );
}

// Shown while a client navigation fetches the plugin: the same band and columns
// as the page, with empty blocks, so the layout does not jump when it arrives.
export function PluginDetailSkeleton() {
  const block = "animate-pulse rounded-md";
  return (
    <div aria-busy="true" aria-label="Loading plugin">
      <section className="relative flex min-h-[313px] flex-col items-start gap-4 overflow-hidden bg-band px-5 pt-12 pb-[52px] md:px-20">
        <BandBackground blueGlowTop="top-[-240px]" />
        <div className={cn(block, "relative h-4 w-64 bg-white/10")} />
        <div className={cn(block, "relative h-10 w-full max-w-[460px] bg-white/15 md:h-14")} />
        <div className={cn(block, "relative h-14 w-full max-w-[900px] bg-white/10")} />
        <div className={cn(block, "relative h-7 w-full max-w-[560px] bg-white/10")} />
      </section>
      <div className="flex flex-col gap-14 px-5 pt-14 pb-24 md:px-20 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className={cn(block, "h-8 w-48 bg-secondary")} />
          <div className="grid gap-4 md:grid-cols-2">
            <div className={cn(block, "h-44 rounded-2xl bg-secondary")} />
            <div className={cn(block, "h-44 rounded-2xl bg-secondary")} />
          </div>
        </div>
        <div className={cn(block, "h-[520px] w-full shrink-0 rounded-2xl bg-secondary lg:w-[360px]")} />
      </div>
    </div>
  );
}
