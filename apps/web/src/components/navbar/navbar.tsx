import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useTheme } from "next-themes";

import { useHotkeys } from "~/hooks/use-hotkey/use-hotkey";
import useMounted from "~/hooks/use-mounted";
import { cn } from "~/lib/utils";

import { Icons } from "../icons";
import Logo from "../logo";

const navItems = [
  { title: "Home", href: "/", shortcut: "h" },
  { title: "Apps", href: "/apps", shortcut: "a" },
  { title: "Projects", href: "/projects", shortcut: "p" },
  { title: "Writing", href: "/writing", shortcut: "w" },
] as const;

function useIsActive() {
  const { pathname } = useLocation();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      title="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="ds-focus-ring flex w-fit items-center gap-1.5 rounded-[4px] text-(--ds-tertiary) transition-colors hover:text-(--ds-ink-strong)"
    >
      {isDark ? (
        <Icons.sun className="size-4" />
      ) : (
        <Icons.moon className="size-4" />
      )}
      {showLabel ? (
        <span className="ds-ps">{isDark ? "Light mode" : "Dark mode"}</span>
      ) : null}
    </button>
  );
}

export function MobileHeader() {
  const isActive = useIsActive();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-(--ds-page)/90 px-6 py-4 backdrop-blur-sm laptop:hidden">
      <Link to="/" aria-label="Home">
        <Logo className="size-5 text-(--ds-ink)" />
      </Link>
      <nav className="flex items-center gap-4">
        {navItems.slice(1).map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "ds-nav transition-colors",
              isActive(item.href)
                ? "text-(--ds-ink-strong)"
                : "text-(--ds-secondary) hover:text-(--ds-ink-strong)"
            )}
          >
            {item.title}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}

export function Sidebar() {
  const isActive = useIsActive();
  const navigate = useNavigate();

  useHotkeys([
    ["h", () => navigate({ to: "/" })],
    ["a", () => navigate({ to: "/apps" })],
    ["p", () => navigate({ to: "/projects" })],
    ["w", () => navigate({ to: "/writing" })],
  ]);

  return (
    <aside className="hidden w-[224px] shrink-0 laptop:block">
      <div className="sticky top-0 h-svh">
        <nav className="flex h-full flex-col justify-between px-7 pt-32 pb-11">
          <div className="flex flex-col gap-5">
            <Link to="/" aria-label="Home" className="w-fit">
              <Logo className="size-[18px] text-(--ds-ink)" />
            </Link>
            <ul className="flex flex-col gap-0.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      "ds-nav group inline-flex items-baseline gap-2 transition-colors",
                      isActive(item.href)
                        ? "text-(--ds-ink-strong)"
                        : "text-(--ds-secondary) hover:text-(--ds-ink-strong)"
                    )}
                  >
                    {item.title}
                    <span
                      aria-hidden="true"
                      className="ds-mono text-(--ds-faint) opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      {item.shortcut}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ThemeToggle showLabel />
        </nav>
      </div>
    </aside>
  );
}
