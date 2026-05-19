import { Github, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const TECH_STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind v4",
  "shadcn/ui",
  "react-hook-form",
  "Zod",
];

export function AboutCallout() {
  return (
    <div className="overflow-hidden rounded-xl border bg-gradient-to-br from-aviation-blue/5 via-card to-card p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="size-4" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">About this project</p>
            <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
              An analytics dashboard and structured pilot reporting form, built on{" "}
              {siteConfig.dataset.recordCount.toLocaleString()} records from the{" "}
              {siteConfig.dataset.label}. The dashboard surfaces risk patterns and
              data quality gaps; the form is designed to close those gaps at
              capture time.
            </p>
          </div>
        </div>
        <a
          href={siteConfig.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted md:self-auto"
        >
          <Github className="size-3.5" />
          View source
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-4">
        {TECH_STACK.map((tag) => (
          <span
            key={tag}
            className="rounded-full border bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
