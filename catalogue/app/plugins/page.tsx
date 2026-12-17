import type { Metadata } from "next";
import { PluginDirectory } from "@/components/PluginDirectory";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPlugins } from "@/lib/plugins";

export const metadata: Metadata = {
  title: "Maven plugins · Maven Plugin Catalogue",
  description: "All plugins in the catalogue, with filters by task, maintainer and persona.",
};

export default function PluginsPage() {
  const plugins = getPlugins();

  return (
    <>
      <SiteHeader />
      <main>
        <PluginDirectory plugins={plugins} />
      </main>
      <SiteFooter />
    </>
  );
}
