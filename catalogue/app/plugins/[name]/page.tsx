import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PluginDetail, PluginDetailSkeleton } from "@/components/PluginDetail";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPlugins } from "@/lib/plugins";

type PluginPageProps = {
  params: Promise<{ name: string }>;
};

// One page per plugin in data/plugins.yaml, built at build time.
// Other names render the not-found page.
export function generateStaticParams() {
  return getPlugins().map((plugin) => ({ name: plugin.name }));
}

export async function generateMetadata({ params }: PluginPageProps): Promise<Metadata> {
  const { name } = await params;
  const plugin = getPlugins().find((item) => item.name === name);
  if (!plugin) return {};
  return {
    title: `${plugin.name} · Maven Plugin Catalogue`,
    description: plugin.summary,
  };
}

// The header and footer are the same for every plugin, so links to any plugin
// share one prefetched shell. Only the part that reads the URL waits in Suspense.
export default function PluginPage({ params }: PluginPageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <Suspense fallback={<PluginDetailSkeleton />}>
          <PluginContent params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function PluginContent({ params }: PluginPageProps) {
  const { name } = await params;
  const plugins = getPlugins();
  const plugin = plugins.find((item) => item.name === name);
  if (!plugin) notFound();
  return <PluginDetail plugin={plugin} plugins={plugins} />;
}
