import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/source-serif-4";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import { Footer } from "~/components/footer";
import { MobileHeader, Sidebar } from "~/components/navbar";
import { ThemeProvider } from "~/components/theme-provider";
import { TooltipProvider } from "~/components/ui/tooltip";
import "~/styles/design-system.css";
import "~/styles/globals.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { title: "Ahmed" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "description",
        content:
          "Welcome to my portfolio! I'm Ahmed, a passionate developer crafting unique digital experiences.",
      },
      { property: "og:image", content: "/opengraph-template.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.ahm0xc.me/" },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  notFoundComponent: NotFound,
  component: RootDocument,
});

function NotFound() {
  return (
    <div className="flex flex-col gap-6 px-6 laptop:px-8">
      <h1 className="ds-h1 text-(--ds-ink)">Page not found</h1>
      <p className="ds-pl text-(--ds-muted)">
        Nothing lives at this address.{" "}
        <a className="ds-inline-link" href="/">
          Go back home
        </a>
        .
      </p>
    </div>
  );
}

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body
        className="ds flex min-h-screen flex-col font-sans"
        style={
          {
            "--font-geist-sans": "'Geist Variable', sans-serif",
            "--font-geist-mono": "'Geist Mono Variable', monospace",
            "--font-heading": "'Source Serif 4 Variable', Georgia, serif",
          } as React.CSSProperties
        }
      >
        <Analytics />
        <SpeedInsights />
        <ThemeProvider>
          <TooltipProvider>
            <MobileHeader />
            <div className="mx-auto flex w-full max-w-[1248px] flex-1 justify-center">
              <Sidebar />
              <main className="relative min-w-0 flex-1 border-(--ds-hairline) pt-10 pb-20 laptop:max-w-[800px] laptop:border-x laptop:pt-32 laptop:pb-28">
                <Outlet />
              </main>
              <div className="hidden w-[224px] shrink-0 laptop:block" />
            </div>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
