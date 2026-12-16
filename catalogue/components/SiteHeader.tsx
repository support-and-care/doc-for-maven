import Link from "next/link";
import { Button } from "@/components/ui/button";
import { links } from "@/lib/links";
import { Logo } from "./Logo";

const navItem = "h-auto px-3.5 py-2 text-sm font-medium text-subtle rounded-[10px]";

export function SiteHeader() {
  return (
    <header className="relative z-10 flex flex-wrap items-center gap-2 border-b bg-card px-5 py-5 md:px-12">
      <Link href="/" aria-label="Maven Plugin Catalogue home">
        <Logo />
      </Link>
      <nav aria-label="Main" className="flex gap-2 md:ml-auto">
        <Button
          asChild
          variant="ghost"
          className={`${navItem} bg-accent font-semibold text-accent-foreground hover:bg-accent hover:text-accent-foreground`}
        >
          <Link href="/" aria-current="page">
            Catalog
          </Link>
        </Button>
        <Button asChild variant="ghost" className={navItem}>
          <a href={links.docs}>Docs</a>
        </Button>
        <Button asChild variant="ghost" className={navItem}>
          <a href={links.addPlugin}>Add your plugin</a>
        </Button>
      </nav>
    </header>
  );
}
