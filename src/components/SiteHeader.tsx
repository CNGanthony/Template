import { Link, useLocation } from "@tanstack/react-router";
import { Phone, ChevronDown, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SITES, getSiteFromPath } from "@/lib/sites";
import { useLeadFlow } from "@/components/LeadFlow";

// Legacy export kept for any old imports
export const PHONE_DISPLAY = SITES[1].phoneDisplay;
export const PHONE_HREF = SITES[1].phoneHref;

function WebsiteSwitcher({ activeId }: { activeId: number }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold hover:bg-accent transition-colors">
        Website {activeId}
        <ChevronDown className="h-3 w-3 opacity-60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[14rem]">
        {Object.values(SITES).map((s) => {
          const isActive = s.id === activeId;
          const content = (
            <>
              {isActive ? <Check className="mr-2 h-3.5 w-3.5" /> : <span className="mr-2 w-3.5" />}
              <span className="flex-1">{s.label}</span>
              {!s.available && <span className="text-[10px] opacity-60">soon</span>}
            </>
          );
          if (!s.available || isActive) {
            return (
              <DropdownMenuItem key={s.id} disabled className={isActive ? "font-semibold opacity-100" : ""}>
                {content}
              </DropdownMenuItem>
            );
          }
          return (
            <DropdownMenuItem key={s.id} asChild>
              <Link to={s.path}>{content}</Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const site = getSiteFromPath(pathname);
  const { open } = useLeadFlow();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between gap-4">
        <Link to={site.path} className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg grid place-items-center text-[color:var(--leaf-foreground)]" style={{ background: "var(--gradient-leaf)" }}>
            <span className="font-display font-black text-sm">{site.brand[0]}</span>
          </span>
          <span className="font-display font-bold tracking-tight text-lg">{site.brand}</span>
          <span className="hidden sm:inline text-xs text-muted-foreground ml-1">{site.tagline}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          {site.nav.map((n, i) => (
            <Link
              key={i}
              to={n.to}
              hash={n.hash}
              className="px-4 py-2 rounded-full text-muted-foreground hover:text-foreground transition-colors"
              activeOptions={{ exact: !n.hash && n.to === site.path }}
              activeProps={!n.hash ? { className: "px-4 py-2 rounded-full text-foreground bg-accent" } : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {site.phoneDisplay && (
            <a href={site.phoneHref} className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-[color:var(--leaf)]">
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          )}
          {site.ctaLabel && (
            <button onClick={() => open(site.id)} className="hidden md:inline-flex btn-primary !px-4 !py-2 text-xs">
              {site.ctaLabel}
            </button>
          )}
          <WebsiteSwitcher activeId={site.id} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { pathname } = useLocation();
  const site = getSiteFromPath(pathname);
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">{site.brand} {site.tagline}</div>
          {site.phoneDisplay && (
            <a href={site.phoneHref} className="mt-4 inline-flex items-center gap-2 font-semibold text-[color:var(--leaf)]">
              <Phone className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          )}
        </div>
        <div className="text-muted-foreground">
          <div className="font-semibold mb-2 text-foreground">Mock website {site.id} of 6</div>
          Use the dropdown in the header to switch between sites.
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.brand}
      </div>
    </footer>
  );
}

export function MobileCallBar() {
  const { pathname } = useLocation();
  const site = getSiteFromPath(pathname);
  const { open } = useLeadFlow();
  if (!site.phoneDisplay) return null;
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-border bg-background/95 backdrop-blur p-3 flex gap-2">
      <a
        href={site.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 font-semibold text-[color:var(--leaf-foreground)]"
        style={{ background: "var(--gradient-leaf)" }}
      >
        <Phone className="h-4 w-4" /> Call Now
      </a>
      {site.ctaLabel && (
        <button
          onClick={() => open(site.id)}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 font-semibold border border-border bg-card"
        >
          {site.ctaLabel}
        </button>
      )}
    </div>
  );
}
