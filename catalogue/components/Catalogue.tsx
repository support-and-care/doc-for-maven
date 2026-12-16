"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import searchIcon from "@/app/assets/search-icon.svg";
import {
  CATEGORIES,
  type CategoryId,
  matchesQuery,
  type Plugin,
  shortName,
} from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { categoryStyles } from "./categoryStyles";
import { PluginCard } from "./PluginCard";

// Number of plugins shown before "Show all plugins".
const POPULAR_LIMIT = 6;
const POPULAR_TASKS_LIMIT = 4;

const section =
  "mx-auto w-full max-w-[calc(1344px+2*3rem)] scroll-mt-6 px-5 pt-[72px] md:px-12";
const sectionTitle = "font-display text-[30px] font-bold tracking-[-0.6px]";
const sectionSubtitle = "mt-1.5 text-[15px] text-subtle";
const headingLink =
  "h-auto p-0 text-sm font-semibold text-brand md:ml-auto";

type CatalogueProps = {
  plugins: Plugin[];
};

// Search, category tiles and plugin cards. They share one filter state:
// typing a query or picking a category narrows the plugin cards below.
export function Catalogue({ plugins }: CatalogueProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [showAll, setShowAll] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLElement>(null);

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

  // The most common tasks in the data, as one-click searches.
  const popularTasks = useMemo(() => {
    const counts = new Map<string, number>();
    for (const plugin of plugins) counts.set(plugin.task, (counts.get(plugin.task) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, POPULAR_TASKS_LIMIT)
      .map(([task]) => task);
  }, [plugins]);

  const isFiltered = query.trim() !== "" || category !== null;
  const matches = plugins.filter(
    (plugin) => (category === null || plugin.category === category) && matchesQuery(plugin, query),
  );
  const visible = isFiltered || showAll ? matches : matches.slice(0, POPULAR_LIMIT);
  const hiddenCount = matches.length - visible.length;

  function scrollToResults() {
    resultsRef.current?.scrollIntoView({ block: "start" });
  }

  function search(text: string) {
    setQuery(text);
    setCategory(null);
    scrollToResults();
  }

  function pickCategory(id: CategoryId) {
    setCategory(category === id ? null : id);
    setQuery("");
    scrollToResults();
  }

  function showEverything() {
    setQuery("");
    setCategory(null);
    setShowAll(true);
    scrollToResults();
  }

  const categoryLabel = CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <>
      {/* Pulled up by 36px so the card sits on the hero's lower edge. */}
      <section
        id="search"
        aria-label="Search plugins"
        className="relative -mt-9 flex flex-col items-center gap-5 px-5 md:px-12"
      >
        <form
          role="search"
          className="flex w-full max-w-[880px] items-center gap-3.5 rounded-2xl border bg-card py-2.5 pr-2.5 pl-4 shadow-search focus-within:shadow-search-focus md:pl-7"
          onSubmit={(event) => {
            event.preventDefault();
            scrollToResults();
          }}
        >
          <img src={searchIcon.src} width={18} height={18} alt="" aria-hidden="true" />
          <label htmlFor="plugin-search" className="sr-only">
            Search plugins by name or task
          </label>
          <Input
            id="plugin-search"
            ref={inputRef}
            type="search"
            autoComplete="off"
            placeholder={`try "run my tests" · "surefire" · "check for updates"`}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCategory(null);
            }}
            className="h-auto flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-[15px] shadow-none focus-visible:ring-0 md:text-[15px]"
          />
          <kbd
            title="Press ⌘K or Ctrl+K to search"
            className="hidden rounded-md border bg-secondary px-2 py-[3px] font-mono text-xs font-medium text-subtle md:inline"
          >
            ⌘K
          </kbd>
          <Button
            type="submit"
            className="h-auto rounded-xl bg-linear-to-b from-navy-light to-navy px-[18px] py-3.5 text-[15px] font-semibold shadow-search-button hover:from-[#243a5e] hover:to-[#12284a] md:px-7 md:py-4"
          >
            Search
          </Button>
        </form>

        {popularTasks.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.24px] text-muted-foreground">
              Popular
            </span>
            {popularTasks.map((task) => (
              <Button
                key={task}
                type="button"
                variant="outline"
                onClick={() => search(task)}
                className="h-auto rounded-full bg-card px-[13px] py-1.5 font-mono text-xs font-normal shadow-chip hover:border-brand hover:bg-card hover:text-brand"
              >
                {task}
              </Button>
            ))}
          </div>
        )}
      </section>

      <section id="categories" aria-labelledby="categories-title" className={section}>
        <div className="mb-6 flex flex-wrap items-end gap-4">
          <div>
            <h2 id="categories-title" className={sectionTitle}>
              Browse by category
            </h2>
            <p className={sectionSubtitle}>Start from the part of the build you’re working on.</p>
          </div>
          {category !== null && (
            <Button variant="link" className={headingLink} onClick={() => setCategory(null)}>
              All categories →
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map(({ id, label }) => {
            const inCategory = plugins.filter((plugin) => plugin.category === id);
            const examples = inCategory.slice(0, 3).map((plugin) => shortName(plugin.name));
            const active = category === id;
            return (
              <Card
                key={id}
                className={cn(
                  "relative gap-5 rounded-2xl border p-6 shadow-card ring-0 hover:border-border-strong",
                  active && "border-brand hover:border-brand",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("w-fit rounded-xl p-[13px]", categoryStyles[id].tint)}
                >
                  <span className={cn("block size-[18px] rounded-[5px]", categoryStyles[id].glyph)} />
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    {/* The button covers the whole tile, so the tile is one click target. */}
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => pickCategory(id)}
                      className="font-display text-[19px] font-bold tracking-[-0.19px] outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                    >
                      {label}
                    </button>
                    <Badge
                      variant="secondary"
                      className="h-auto rounded-full px-2 py-0.5 font-mono text-[11px] font-medium text-subtle"
                    >
                      {inCategory.length} {inCategory.length === 1 ? "plugin" : "plugins"}
                    </Badge>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {examples.length > 0 ? examples.join(" · ") : "No plugins yet"}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section
        id="plugins"
        ref={resultsRef}
        aria-labelledby="plugins-title"
        className={cn(section, "pt-16")}
      >
        <div className="mb-6 flex flex-wrap items-end gap-4">
          <div>
            <h2 id="plugins-title" className={sectionTitle}>
              {isFiltered ? (categoryLabel ?? "Search results") : "Popular plugins"}
            </h2>
            <p className={sectionSubtitle} aria-live="polite">
              {isFiltered
                ? `${matches.length} ${matches.length === 1 ? "plugin matches" : "plugins match"}${
                    query.trim() ? ` “${query.trim()}”` : ""
                  }.`
                : "The essentials most Maven builds reach for first."}
            </p>
          </div>
          <Button variant="link" className={headingLink} onClick={showEverything}>
            Browse all {plugins.length} →
          </Button>
        </div>

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((plugin) => (
              <PluginCard key={plugin.name} plugin={plugin} />
            ))}
          </div>
        ) : (
          <p className="py-10 text-[15px] text-subtle">
            No plugin matches yet. Try a task such as “run tests”, or{" "}
            <Button
              variant="link"
              className="h-auto p-0 text-[15px] font-semibold text-brand underline"
              onClick={showEverything}
            >
              show all plugins
            </Button>
            .
          </p>
        )}
      </section>

      {(hiddenCount > 0 || isFiltered) && (
        <div className="flex justify-center pt-10">
          <Button
            variant="outline"
            onClick={showEverything}
            className="h-auto rounded-xl bg-card px-7 py-3.5 text-[15px] font-semibold shadow-card hover:border-border-strong hover:bg-card"
          >
            Show all plugins
          </Button>
        </div>
      )}
    </>
  );
}
