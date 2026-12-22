import Image from "next/image";
import { apacheLinks, links } from "@/lib/links";
import liveDot from "@/app/assets/status-dot-live.svg";
import { Logo } from "./Logo";

// Set in next.config.ts when the site is built, which is when the data is read.
const BUILT_AT = new Date(process.env.BUILD_TIME ?? 0);

function formatBuildTime(date: Date): string {
  const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
  return `${day} ${time} UTC`;
}

const columnTitle = "font-mono text-[11px] font-medium tracking-[1.54px] text-on-dark-muted";
const column = "flex min-w-0 flex-1 flex-col items-start gap-3.5 text-sm";
const footerLink = "hover:text-on-dark hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-on-dark-strong">
      <div className="flex flex-wrap gap-10 px-5 pt-16 pb-12 md:px-12 lg:flex-nowrap lg:gap-16">
        <div className="flex w-full shrink-0 flex-col gap-4 lg:w-[360px]">
          <Logo tone="dark" />
          <p className="text-sm leading-[22px] text-on-dark-secondary">
            Find, judge and adopt the right plugin for the job - one YAML file for all plugins,
            refreshed daily by CI.
          </p>
        </div>

        <nav className={column} aria-labelledby="footer-catalog">
          <h2 id="footer-catalog" className={columnTitle}>
            CATALOG
          </h2>
          <a href="/plugins" className={footerLink}>
            All plugins
          </a>
          <a href="/#categories" className={footerLink}>
            Categories
          </a>
          <a href="/#search" className={footerLink}>
            Popular tasks
          </a>
        </nav>

        <nav className={column} aria-labelledby="footer-contribute">
          <h2 id="footer-contribute" className={columnTitle}>
            CONTRIBUTE
          </h2>
          <a href={links.addPlugin} className={footerLink}>
            Add your plugin
          </a>
          <a href={links.suggestChange} className={footerLink}>
            Suggest a change
          </a>
          <a href={links.repository} className={footerLink}>
            GitHub
          </a>
        </nav>

        <div className={column}>
          <h2 className={columnTitle}>DATA</h2>
          <p className="flex items-center gap-2 font-mono text-xs font-medium lg:whitespace-nowrap">
            {/* 8px dot; the SVG is larger to make room for its glow. */}
            <span aria-hidden="true" className="relative size-2 shrink-0">
              <Image src={liveDot} alt="" unoptimized className="absolute -inset-1.5 max-w-none" />
            </span>
            Last CI refresh · {formatBuildTime(BUILT_AT)}
          </p>
          <p className="font-mono text-xs text-on-dark-secondary">Versions · Maven Central</p>
          <p className="font-mono text-xs text-on-dark-secondary">Security · Dependency-Track</p>
        </div>
      </div>

      <div className="px-5 pb-10 md:px-12">
        <p className="border-t border-on-dark-border pt-6 text-xs text-on-dark-secondary">
          {apacheLinks.map((link, index) => (
            <span key={link.href}>
              {index > 0 && " · "}
              <a href={link.href} className={footerLink}>
                {link.label}
              </a>
            </span>
          ))}
        </p>
        <p className="mt-2.5 text-[11px] text-on-dark-muted">
          Apache, Apache Maven™, and the Apache Maven™ logo are either registered trademarks or
          trademarks of the Apache Software Foundation.
        </p>
      </div>
    </footer>
  );
}
