"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type Line, type TokenKind, toText } from "@/lib/quickstart";
import { cn } from "@/lib/utils";

const tokenColors: Record<TokenKind, string> = {
  tag: "text-on-dark-secondary",
  value: "text-brand-secondary",
  text: "text-on-dark-strong",
};

const trigger = cn(
  "h-auto flex-none rounded-none border-0 px-0 pt-[15px] pb-3 font-mono text-xs font-normal",
  "text-on-dark-muted hover:text-on-dark data-active:font-medium data-active:text-on-dark",
  "after:h-0.5 after:rounded-[1px] after:bg-brand group-data-horizontal/tabs:after:bottom-0",
);
const panel = "m-0 px-6 pt-5 pb-6 font-mono text-[13px] leading-[22px]";

type QuickstartTabsProps = {
  pom: Line[];
  command: string;
};

// Code block with a pom.xml tab and a command-line tab; Copy copies the open tab.
export function QuickstartTabs({ pom, command }: QuickstartTabsProps) {
  const [tab, setTab] = useState("pom");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(tab === "pom" ? toText(pom) : command);
      setCopied(true);
    } catch (error) {
      console.error("Copying the quickstart snippet failed", error);
    }
  }

  return (
    <Tabs
      value={tab}
      onValueChange={(value) => {
        setTab(value);
        setCopied(false);
      }}
      className="w-full gap-0 overflow-hidden rounded-2xl border border-white/6 bg-navy shadow-code"
    >
      <div className="flex items-center gap-6 border-b border-white/8 px-[22px]">
        <TabsList variant="line" className="h-auto gap-6 p-0">
          <TabsTrigger value="pom" className={trigger}>
            pom.xml
          </TabsTrigger>
          <TabsTrigger value="command" className={trigger}>
            Command line
          </TabsTrigger>
        </TabsList>
        <button
          type="button"
          onClick={copy}
          className="ml-auto text-xs font-semibold text-brand hover:underline"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        <span aria-live="polite" className="sr-only">
          {copied ? "Copied to the clipboard" : ""}
        </span>
      </div>
      <TabsContent value="pom">
        <pre className={cn(panel, "overflow-x-auto")}>
          <code>
            {pom.map((tokens, index) => (
              <span key={index} className="block">
                {tokens.map((token, part) => (
                  <span key={part} className={tokenColors[token.kind]}>
                    {token.text}
                  </span>
                ))}
              </span>
            ))}
          </code>
        </pre>
      </TabsContent>
      <TabsContent value="command">
        <pre className={cn(panel, "overflow-x-auto text-on-dark-strong")}>
          <code>{command}</code>
        </pre>
      </TabsContent>
    </Tabs>
  );
}
