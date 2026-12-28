import { useRef } from "react";

import { cn } from "~/lib/utils";

import type { TagTone } from "./tokens";

interface DsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function DsButton({
  variant = "primary",
  className,
  ...props
}: DsButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "ds-button",
        variant === "primary" ? "ds-button-primary" : "ds-button-secondary",
        className
      )}
      {...props}
    />
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center overflow-clip border-l-4 border-(--ds-rule) bg-(--ds-card) py-[5px] pr-3 pl-5 laptop:border-l-2 laptop:pl-8">
        <span className="ds-ps whitespace-nowrap text-(--ds-muted-2)">
          {children}
        </span>
      </div>
    </div>
  );
}

export function AnchorHeading({
  id,
  as: Heading = "h2",
  children,
}: {
  id: string;
  as?: "h1" | "h2";
  children: React.ReactNode;
}) {
  function copyLink() {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    window.history.replaceState(null, "", `#${id}`);
    void navigator.clipboard?.writeText(url);
  }

  return (
    <Heading className="ds-h1 text-pretty text-(--ds-ink)">
      <button
        type="button"
        title="Copy link to this section"
        onClick={copyLink}
        className="group/anchor ds-focus-ring inline-block rounded-[4px] text-left"
      >
        {children}
        <span
          aria-hidden="true"
          className="ml-1 text-[0.7em] text-(--ds-tertiary) opacity-0 transition-opacity group-hover/anchor:opacity-100 group-focus-visible/anchor:opacity-100"
          style={{ fontFamily: "var(--ds-font-mono)" }}
        >
          #
        </span>
      </button>
    </Heading>
  );
}

export function Tag({
  tone = "neutral",
  children,
}: {
  tone?: TagTone;
  children: React.ReactNode;
}) {
  return (
    <span
      className="ds-tag"
      style={{
        background: `var(--ds-tag-${tone}-bg)`,
        color: `var(--ds-tag-${tone}-text)`,
        boxShadow: `inset 0 0 0 1px var(--ds-tag-${tone}-border)`,
      }}
    >
      {children}
    </span>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RowLink({
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="ds-row-link ds-focus-ring ds-pl group" {...props}>
      <span className="flex-1">{children}</span>
      <ArrowIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
    </a>
  );
}

export function StatusDot({
  color = "var(--ds-blue)",
  children,
}: {
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <span className="flex w-fit items-center gap-1.5 text-(--ds-tertiary)">
      <span
        className="size-[5px] shrink-0 rounded-full"
        style={{ background: color }}
      />
      <span className="ds-ps">{children}</span>
    </span>
  );
}

export function Stat({
  label,
  value,
  unit,
  children,
}: {
  label: string;
  value: string;
  unit: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[13px] text-(--ds-muted)">{label}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="text-xl leading-none font-medium text-(--ds-ink) tabular-nums">
          {value}
        </span>
        <span className="ds-pm text-(--ds-muted) opacity-80">{unit}</span>
        {children}
      </div>
    </div>
  );
}

export function Terminal({
  title,
  lines,
}: {
  title: string;
  lines: { kind: "comment" | "command"; text: string }[];
}) {
  return (
    <div className="ds-terminal">
      <div className="ds-terminal-titlebar">
        <div className="ds-terminal-lights">
          <i style={{ background: "#ff5f57" }} />
          <i style={{ background: "#febc2e" }} />
          <i style={{ background: "#28c840" }} />
        </div>
        <div className="ds-terminal-title">{title}</div>
      </div>
      <pre className="ds-terminal-body">
        {lines.map((line) => (
          <span
            key={line.text}
            className={
              line.kind === "comment" ? "ds-terminal-comment" : undefined
            }
          >
            {line.text}
            {"\n"}
          </span>
        ))}
        <span className="ds-terminal-caret" />
      </pre>
    </div>
  );
}

export function HoverList({ children }: { children: React.ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  function activate(event: React.SyntheticEvent<HTMLDivElement>) {
    const row = (event.target as HTMLElement).closest<HTMLElement>(
      ".ds-list-row"
    );
    if (!row || !listRef.current || !fillRef.current) return;
    fillRef.current.style.transform = `translateY(${row.offsetTop + 5}px)`;
    listRef.current.dataset.active = "true";
  }

  function deactivate() {
    if (listRef.current) listRef.current.dataset.active = "false";
  }

  return (
    <div
      ref={listRef}
      className="ds-list"
      onMouseOver={activate}
      onFocus={activate}
      onMouseLeave={deactivate}
      onBlur={deactivate}
    >
      <div ref={fillRef} className="ds-list-fill" />
      {children}
    </div>
  );
}

export function Section({
  id,
  label,
  title,
  description,
  className,
  children,
}: {
  id: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-12">
      <SectionLabel>{label}</SectionLabel>
      <div className="mt-8 flex flex-col gap-4 px-6 laptop:px-8">
        <AnchorHeading id={id}>{title}</AnchorHeading>
        {description ? (
          <p className="ds-pl text-pretty text-(--ds-muted)">{description}</p>
        ) : null}
      </div>
      <div
        className={cn(
          "flex flex-col px-6 laptop:px-8",
          description ? "mt-10" : "mt-8",
          className ?? "gap-12"
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function PageHeader({
  title,
  children,
  back,
}: {
  title: string;
  children?: React.ReactNode;
  back?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-6 px-6 pb-8 laptop:px-8">
      {back}
      <h1 className="ds-h1 text-pretty text-(--ds-ink)">{title}</h1>
      {children ? (
        <div className="ds-pl flex flex-col gap-4 text-pretty text-(--ds-muted)">
          {children}
        </div>
      ) : null}
    </header>
  );
}

export function CoverImage({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "[container-type:inline-size] relative aspect-video w-full overflow-clip rounded-[14px] bg-(--ds-card)",
        className
      )}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-[filter] duration-200 group-hover:brightness-[0.96]"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/25 px-[8%] pb-[2%] text-center text-white">
        <span
          className="text-[6cqw] leading-[1.08] tracking-[-0.025em] whitespace-pre-line"
          style={{ fontFamily: "var(--ds-font-display)" }}
        >
          {title}
        </span>
      </div>
    </div>
  );
}

export function NewsCard({
  cover,
  date,
  title,
  image,
}: {
  cover: string;
  date: string;
  title: string;
  image: string;
}) {
  return (
    <article className="min-w-0">
      <a
        href="#components"
        aria-label={title}
        className="group flex h-full flex-col gap-4 rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--ds-ink)"
      >
        <CoverImage src={image} title={cover} />
        <div className="flex flex-col gap-2">
          <time className="ds-ps text-(--ds-muted)">{date}</time>
          <h3 className="ds-pl text-balance text-(--ds-ink) transition-colors group-hover:text-(--ds-ink-strong)">
            {title}
          </h3>
        </div>
      </a>
    </article>
  );
}

export function PhotoStrip({
  photos,
}: {
  photos: { src: string; alt: string; ratio: string }[];
}) {
  return (
    <div className="ds-photo-strip">
      <div className="ds-photo-track">
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="ds-photo-card"
            style={{ aspectRatio: photo.ratio }}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TextField({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="ds-ps text-(--ds-muted-2)">{label}</span>
      <input
        className="ds-input ds-focus-ring rounded-[10px] border border-(--ds-line) bg-(--ds-field) px-3.5 py-2 text-(--ds-ink) placeholder:text-(--ds-tertiary)"
        {...props}
      />
    </label>
  );
}
