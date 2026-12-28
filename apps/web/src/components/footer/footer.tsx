import { Link } from "@tanstack/react-router";

import { SectionLabel } from "~/components/design-system/primitives";
import Signature from "~/components/signature";

const linkClass =
  "ds-nav w-fit whitespace-nowrap text-(--ds-muted-2) transition-colors hover:text-(--ds-ink-strong)";

const siteLinks = [
  { title: "Home", href: "/" },
  { title: "Apps", href: "/apps" },
  { title: "Projects", href: "/projects" },
  { title: "Writing", href: "/writing" },
  { title: "Design system", href: "/design-system" },
] as const;

const socialLinks = [
  { title: "X", href: "https://x.com/ahm0xc" },
  { title: "LinkedIn", href: "https://www.linkedin.com/in/ahm0xc/" },
  { title: "Email", href: "mailto:ahm0xc@proton.me" },
];

const year = new Date().getFullYear();

function Column({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 border-(--ds-line-strong) laptop:w-42 laptop:border-l laptop:py-12">
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-col gap-1 pl-6 laptop:pl-8">{children}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-(--ds-subtle)">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col laptop:min-h-[280px] laptop:flex-row">
        <div className="flex flex-col justify-between gap-8 px-6 py-10 laptop:w-[224px] laptop:shrink-0 laptop:px-7 laptop:py-12">
          <Signature className="text-(--ds-ink)" />
          <span className="ds-ps hidden text-(--ds-tertiary) laptop:block">
            ©{year} ahm0xc
          </span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-y-10 pb-10 laptop:flex laptop:gap-4 laptop:pb-0">
          <Column label="Site">
            {siteLinks.map((link) => (
              <Link key={link.href} to={link.href} className={linkClass}>
                {link.title}
              </Link>
            ))}
          </Column>
          <Column label="Elsewhere">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {link.title}
              </a>
            ))}
          </Column>
          <div className="hidden flex-1 border-l border-(--ds-line-strong) laptop:block" />
        </div>
        <span className="ds-ps px-6 pb-10 text-(--ds-tertiary) laptop:hidden">
          ©{year} ahm0xc
        </span>
      </div>
    </footer>
  );
}
