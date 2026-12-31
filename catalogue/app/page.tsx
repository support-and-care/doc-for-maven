import { Catalogue } from "@/components/Catalogue";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPlugins } from "@/lib/plugins";

export default function Home() {
  const plugins = getPlugins();

  return (
    <>
      <SiteHeader />
      <main className="pb-24">
        <Hero pluginCount={plugins.length} />
        <Catalogue plugins={plugins} />
      </main>
      <SiteFooter />
    </>
  );
}
