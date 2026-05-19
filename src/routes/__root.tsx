import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader, SiteFooter, MobileCallBar } from "../components/SiteHeader";
import { LeadFlowProvider } from "../components/LeadFlow";
import { getSiteFromPath } from "@/lib/sites";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold">404</h1>
        <p className="mt-4 text-muted-foreground">We couldn't find that page.</p>
        <Link to="/" className="mt-6 inline-flex btn-primary">Back home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Something went wrong.</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full border border-border px-4 py-2 text-sm"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Greenline Lawn & Landscape — Free Quote, Local Pros" },
      { name: "description", content: "Reliable lawn care, landscape design, and hardscaping. Licensed & insured. Same-day quotes. Call (555) 240-7833." },
      { name: "theme-color", content: "#2d6a3e" },
      { property: "og:title", content: "Greenline Lawn & Landscape" },
      { property: "og:description", content: "Trusted local landscaping. Free, same-day quotes." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();
  const site = getSiteFromPath(pathname);
  return (
    <QueryClientProvider client={queryClient}>
      <div className={site.themeClass + " min-h-screen"}>
        <LeadFlowProvider>
          <SiteHeader />
          <main className="min-h-[calc(100vh-4rem)]">
            <Outlet />
          </main>
          <SiteFooter />
          <MobileCallBar />
        </LeadFlowProvider>
      </div>
    </QueryClientProvider>
  );
}
