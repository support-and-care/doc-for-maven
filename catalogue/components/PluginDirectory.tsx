"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import bandGlowBlue from "@/app/assets/band-glow-blue.svg";
import bandGlowOrange from "@/app/assets/band-glow-orange.svg";
import eyebrowDot from "@/app/assets/eyebrow-dot.svg";
import searchIcon from "@/app/assets/search-icon.svg";
import {
  MAINTAINERS,
  matchesQuery,
  type Maintainer,
  type Persona,
  PERSONAS,
  type Plugin,
  popularTasks,
} from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { FilterItem } from "./FilterItem";
import { listColumns, PluginRow } from "./PluginRow";

// Rows shown before "Show all plugins".
const PAGE_SIZE = 12;
const POPULAR_TASKS_LIMIT = 4;

const groupTitle = "font-mono text-[11px] font-medium tracking-[1.32px] text-muted-foreground";
const columnLabel = "font-mono text-[11px] font-medium tracking-[1.1px] text-muted-foreground";

function toggle<T>(set: Set<T>, value: T, on: boolean): Set<T> {
  const next = new Set(set);
  if (on) next.add(value);
  else next.delete(value);
  return next;
}

type PluginDirectoryProps = {
  plugins: Plugin[];
};

// The catalogue page: search, filter panel and the list of all plugins.
// Within one filter group any checked value matches; across groups all must match.
export function PluginDirectory({ plugins }: PluginDirectoryProps) {
  const [query, setQuery] = useState("");
  const [tasks, setTasks] = useState<Set<string>>(new Set());
  const [maintainers, setMaintainers] = useState<Set<Maintainer>>(new Set());
  const [personas, setPersonas] = useState<Set<Persona>>(new Set());
  const [showRetired, setShowRetired] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // ⌘K / Ctrl+K focuses the search field.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Filter options and how many plugins each one has, in the order of the data.
  const taskOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const plugin of plugins) counts.set(plugin.task, (counts.get(plugin.task) ?? 0) + 1);
    return [...counts.entries()];
  }, [plugins]);
  const countBy = (predicate: (plugin: Plugin) => boolean) => plugins.filter(predicate).length;
  const retiredCount = countBy((plugin) => plugin.retired === true);
  const chips = useMemo(
    () => popularTasks(plugins.filter((plugin) => !plugin.retired), POPULAR_TASKS_LIMIT),
    [plugins],
  );

  const matches = plugins.filter(
    (plugin) =>
      (showRetired || !plugin.retired) &&
      (tasks.size === 0 || tasks.has(plugin.task)) &&
      (maintainers.size === 0 || maintainers.has(plugin.maintainer)) &&
      (personas.size === 0 || (plugin.personas ?? []).some((persona) => personas.has(persona))) &&
      matchesQuery(plugin, query),
  );
  const visible = showAll ? matches : matches.slice(0, PAGE_SIZE);
  const isFiltered =
    query.trim() !== "" || tasks.size > 0 || maintainers.size > 0 || personas.size > 0;

  function reset() {
    setQuery("");
    setTasks(new Set());
    setMaintainers(new Set());
    setPersonas(new Set());
    setShowRetired(true);
  }

  return (
    <>
      {/* Title and search band */}
      <section
        aria-labelledby="directory-title"
        className="relative flex flex-col gap-8 overflow-hidden bg-band px-5 py-12 md:px-12 lg:flex-row lg:items-center lg:gap-12"
      >
        {/* Glow positions follow the 1440px frame, anchored to the centre. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={bandGlowBlue}
            alt=""
            unoptimized
            priority
            className="absolute top-[-260px] left-1/2 max-w-none"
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

        <div className="relative flex flex-col items-start gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-on-dark-overlay-line bg-on-dark-overlay px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.24px] text-on-dark-strong">
            {/* 7px dot; the SVG is larger to make room for its glow. */}
            <span aria-hidden="true" className="relative size-[7px] shrink-0">
              <Image src={eyebrowDot} alt="" unoptimized className="absolute -inset-2.5 max-w-none" />
            </span>
            Plugin directory
          </p>
          <h1
            id="directory-title"
            className="font-display text-[36px] font-bold tracking-[-0.03em] text-on-dark md:text-[46px]"
          >
            Maven plugins
          </h1>
          <p className="text-base text-on-dark-secondary">
            {plugins.length} curated plugins · version and security refreshed daily by CI
          </p>
        </div>

        <div
          role="search"
          className="relative flex w-full flex-col items-center gap-3.5 lg:ml-auto lg:w-[680px]"
        >
          <div className="flex w-full items-center gap-3.5 rounded-2xl border bg-card py-3.5 pr-3.5 pl-6 shadow-band-search focus-within:shadow-band-search-focus">
            <img src={searchIcon.src} width={18} height={18} alt="" aria-hidden="true" />
            <label htmlFor="directory-search" className="sr-only">
              Search plugins by name or task
            </label>
            <Input
              id="directory-search"
              ref={inputRef}
              type="search"
              autoComplete="off"
              placeholder={`try "run my tests" · "surefire" · "check for updates"`}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-auto flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-[15px] shadow-none focus-visible:ring-0 md:text-[15px]"
            />
            <kbd
              title="Press ⌘K or Ctrl+K to search"
              className="hidden rounded-md border bg-secondary px-2 py-[3px] font-mono text-xs font-medium text-subtle md:inline"
            >
              ⌘K
            </kbd>
          </div>
          {chips.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="font-mono text-xs font-medium tracking-[0.24px] text-on-dark-secondary">
                Popular
              </span>
              {chips.map((task) => (
                <Button
                  key={task}
                  type="button"
                  variant="outline"
                  onClick={() => setQuery(task)}
                  className="h-auto rounded-full border-on-dark-overlay-line bg-white/6 px-[13px] py-1.5 font-mono text-xs font-normal text-on-dark-strong hover:border-on-dark-strong hover:bg-white/12 hover:text-on-dark"
                >
                  {task}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="flex flex-col gap-10 px-5 pt-16 pb-24 md:px-12 lg:flex-row lg:items-start">
        {/* Filter panel */}
        <aside
          aria-labelledby="filters-title"
          className="flex w-full shrink-0 flex-col gap-7 rounded-2xl border bg-card p-6 drop-shadow-rail lg:w-[248px]"
        >
          <div className="flex items-center">
            <h2
              id="filters-title"
              className="font-display text-[19px] font-bold tracking-[-0.19px]"
            >
              Filters
            </h2>
            <Button
              variant="link"
              onClick={reset}
              className="ml-auto h-auto p-0 text-xs font-medium text-brand"
            >
              Reset
            </Button>
          </div>

          <fieldset className="flex flex-col gap-0.5">
            <legend className={groupTitle}>TASK</legend>
            <div className="pt-2">
              {taskOptions.map(([task, count]) => (
                <FilterItem
                  key={task}
                  id={`task-${task}`}
                  label={task}
                  count={count}
                  checked={tasks.has(task)}
                  onCheckedChange={(on) => setTasks(toggle(tasks, task, on))}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-0.5">
            <legend className={groupTitle}>MAINTAINED BY</legend>
            <div className="pt-2">
              {MAINTAINERS.map((maintainer) => (
                <FilterItem
                  key={maintainer}
                  id={`maintainer-${maintainer}`}
                  label={maintainer}
                  count={countBy((plugin) => plugin.maintainer === maintainer)}
                  checked={maintainers.has(maintainer)}
                  onCheckedChange={(on) => setMaintainers(toggle(maintainers, maintainer, on))}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-0.5">
            <legend className={groupTitle}>PERSONA</legend>
            <div className="pt-2">
              {PERSONAS.map(({ id, label }) => (
                <FilterItem
                  key={id}
                  id={`persona-${id}`}
                  label={label}
                  count={countBy((plugin) => (plugin.personas ?? []).includes(id))}
                  checked={personas.has(id)}
                  onCheckedChange={(on) => setPersonas(toggle(personas, id, on))}
                />
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-4 border-t pt-4">
            <FilterItem
              id="show-retired"
              label="Show retired plugins"
              count={retiredCount}
              checked={showRetired}
              onCheckedChange={setShowRetired}
            />
          </div>
        </aside>

        {/* Plugin list */}
        <section aria-labelledby="results-title" className="flex min-w-0 flex-1 flex-col gap-6">
          <div>
            <h2
              id="results-title"
              className="font-display text-[30px] font-bold tracking-[-0.6px]"
              aria-live="polite"
            >
              {matches.length} {matches.length === 1 ? "plugin" : "plugins"}
            </h2>
            <p className="mt-1.5 text-[15px] text-subtle">
              {isFiltered
                ? "Matching plugins, sorted by build lifecycle."
                : "All plugins, sorted by build lifecycle."}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
            <div
              aria-hidden="true"
              className={cn("hidden border-b bg-background px-7 py-3.5", listColumns)}
            >
              <span className={columnLabel}>PLUGIN</span>
              <span className={columnLabel}>MAINTAINED BY</span>
              <span className={cn(columnLabel, "whitespace-nowrap")}>LATEST VERSION</span>
              <span className={columnLabel}>SECURITY</span>
              <span />
            </div>
            {visible.length > 0 ? (
              <ul>
                {visible.map((plugin) => (
                  <PluginRow key={plugin.name} plugin={plugin} />
                ))}
              </ul>
            ) : (
              <p className="px-7 py-10 text-[15px] text-subtle">
                No plugin matches these filters.{" "}
                <Button
                  variant="link"
                  onClick={reset}
                  className="h-auto p-0 text-[15px] font-semibold text-brand underline"
                >
                  Reset the filters
                </Button>
                .
              </p>
            )}
          </div>

          <div className="flex items-center pt-2">
            <p className="font-mono text-xs text-muted-foreground">
              Showing {visible.length} of {matches.length} {matches.length === 1 ? "plugin" : "plugins"}
            </p>
            {visible.length < matches.length && (
              <Button
                variant="outline"
                onClick={() => setShowAll(true)}
                className="ml-auto h-auto rounded-xl bg-card px-7 py-3.5 text-[15px] font-semibold shadow-card hover:border-border-strong hover:bg-card"
              >
                Show all plugins
              </Button>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
