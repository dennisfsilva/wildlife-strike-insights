import Link from "next/link";
import { Plane } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function AppHeader({ title, subtitle, action }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
        <Link
          href="/dashboard"
          className="flex shrink-0 items-center gap-2 group"
          aria-label={`${siteConfig.projectName} home`}
        >
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-rotate-12">
            <Plane className="size-4" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold text-foreground">
              {siteConfig.projectName}
            </span>
            <span className="text-[11px] text-muted-foreground">
              by {siteConfig.author.name}
            </span>
          </span>
        </Link>

        <div className="min-w-0 flex-1 border-l pl-4 md:pl-6">
          <p className="truncate text-base font-semibold text-foreground md:text-lg">
            {title}
          </p>
          {subtitle && (
            <p className="hidden truncate text-xs text-muted-foreground sm:block">
              {subtitle}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
