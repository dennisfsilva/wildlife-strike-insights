import { Github, Linkedin, Heart, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t">
      <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Data source
            </p>
            <a
              href={siteConfig.dataset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary"
            >
              {siteConfig.dataset.label}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {siteConfig.dataset.recordCount.toLocaleString()} records ·{" "}
              {siteConfig.dataset.yearsLabel}
            </p>
          </div>

          <div className="space-y-2 md:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Connect
            </p>
            <div className="flex items-center gap-2 md:justify-end">
              <a
                href={siteConfig.author.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
              >
                <Github className="size-3.5" />
                GitHub
              </a>
              <a
                href={siteConfig.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
              >
                <Linkedin className="size-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t pt-4 sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            Built with
            <Heart className="size-3 fill-red-500 text-red-500" aria-label="love" />
            by{" "}
            <span className="font-medium text-foreground">{siteConfig.author.name}</span>
          </p>
          <p className="font-mono text-[11px] text-muted-foreground">
            &copy; {year} · {siteConfig.projectName} v0.1
          </p>
        </div>
      </div>
    </footer>
  );
}
