import { cn } from "~/lib/utils";

import {
  AnchorHeading,
  DsButton,
  HoverList,
  CoverImage,
  NewsCard,
  PhotoStrip,
  RowLink,
  Section,
  SectionLabel,
  Stat,
  StatusDot,
  Tag,
  Terminal,
  TextField,
} from "./primitives";
import {
  type ColorToken,
  accentColors,
  coverImages,
  darkRamp,
  fontFamilies,
  galleryImages,
  imageTreatments,
  imageryPrinciples,
  layout,
  lightRamp,
  motion,
  pastelPairs,
  radii,
  shadows,
  spacing,
  statusColors,
  surfaceColors,
  tagTones,
  textColors,
  typeScale,
} from "./tokens";

const sections = [
  { id: "color", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "layout", label: "Layout" },
  { id: "shape", label: "Shape" },
  { id: "motion", label: "Motion" },
  { id: "imagery", label: "Imagery" },
  { id: "components", label: "Components" },
] as const;

const familyStyles = {
  Display: "var(--ds-font-display)",
  Sans: "var(--ds-font-sans)",
  Mono: "var(--ds-font-mono)",
} as const;

const terminalLines = [
  { kind: "comment", text: "# install dependencies" },
  { kind: "command", text: "$ bun install" },
  { kind: "comment", text: "# check types and formatting" },
  { kind: "command", text: "$ bun run check-types && bun run fmt:check" },
  { kind: "comment", text: "# start the dev server" },
  { kind: "command", text: "$ bun run dev" },
] as const;

const listRows = [
  { title: "Design Engineer", meta: "Engineering" },
  { title: "Infrastructure Engineer", meta: "Engineering" },
  { title: "Technical Writer", meta: "Product" },
  { title: "Recruiter", meta: "People" },
];

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="ds-pm text-(--ds-faint)">{title}</p>
      {children}
    </div>
  );
}

function Swatch({ token }: { token: ColorToken }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div
        className="h-14 rounded-[10px] shadow-[inset_0_0_0_1px_var(--ds-hairline)]"
        style={{
          background: token.variable ? `var(${token.variable})` : token.value,
        }}
      />
      <div className="flex flex-col">
        <span className="ds-ps text-(--ds-ink)">{token.name}</span>
        <span className="ds-mono text-(--ds-tertiary)">{token.value}</span>
        {token.note ? (
          <span className="ds-pxs text-(--ds-muted)">{token.note}</span>
        ) : null}
      </div>
    </div>
  );
}

function SwatchGrid({ tokens }: { tokens: ColorToken[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 tablet:grid-cols-4">
      {tokens.map((token) => (
        <Swatch key={token.name} token={token} />
      ))}
    </div>
  );
}

function Ramp({ tokens }: { tokens: ColorToken[] }) {
  return (
    <div className="flex overflow-clip rounded-[10px] shadow-[inset_0_0_0_1px_var(--ds-hairline)]">
      {tokens.map((token, index) => (
        <div
          key={token.name}
          className="flex h-20 min-w-0 flex-1 flex-col justify-end p-2"
          style={{
            background: token.value,
            color: tokens === darkRamp && index >= 3 ? "#ffffff" : "#2c2b31",
          }}
        >
          <span className="ds-pxs truncate">{token.name.split("-")[1]}</span>
          <span className="ds-pxxs hidden truncate opacity-70 tablet:block">
            {token.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function SpecRow({
  name,
  value,
  use,
  children,
}: {
  name: string;
  value: string;
  use: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-(--ds-line) py-3">
      {children}
      <span className="ds-pm w-24 shrink-0 text-(--ds-ink)">{name}</span>
      <span className="ds-mono w-16 shrink-0 text-(--ds-tertiary)">
        {value}
      </span>
      <span className="ds-ps min-w-0 flex-1 text-right text-(--ds-muted)">
        {use}
      </span>
    </div>
  );
}

function Specimen({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="ds-pm text-(--ds-faint)">{title}</p>
      <div className={cn("flex flex-col", className)}>{children}</div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <>
      <header className="flex flex-col gap-10 pb-8">
        <div className="flex flex-col gap-6 px-6 laptop:px-8">
          <AnchorHeading id="top" as="h1">
            Design system
          </AnchorHeading>
          <div className="ds-pl flex flex-col gap-4 text-pretty text-(--ds-muted)">
            <p>
              A quiet, editorial system: small serif headings, tightly tracked
              grotesque body copy, a near-monochrome palette and one saturated
              blue reserved for action.
            </p>
            <p>
              Tokens and component recipes are extracted from{" "}
              <a
                className="ds-inline-link"
                href="https://sfcompute.com/"
                target="_blank"
                rel="noreferrer"
              >
                sfcompute.com
              </a>
              . Every value lives as a{" "}
              <span className="ds-inline-code">--ds-*</span> custom property in{" "}
              <span className="ds-inline-code">design-system.css</span>.
            </p>
          </div>
        </div>
        <nav
          aria-label="Sections"
          className="flex flex-wrap gap-x-5 gap-y-1 px-6 laptop:px-8"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="ds-nav text-(--ds-secondary) transition-colors hover:text-(--ds-ink-strong)"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <Section
        id="color"
        label="Color"
        title="Almost no colour, on purpose"
        description="Warm-cool greys carry structure and hierarchy. Blue appears only on links, the primary button and focus. Status and tag colours are the sole other hues."
      >
        <Group title="Surfaces">
          <SwatchGrid tokens={surfaceColors} />
        </Group>
        <Group title="Text">
          <SwatchGrid tokens={textColors} />
        </Group>
        <Group title="Light ramp">
          <Ramp tokens={lightRamp} />
        </Group>
        <Group title="Dark ramp">
          <Ramp tokens={darkRamp} />
        </Group>
        <Group title="Accent">
          <SwatchGrid tokens={accentColors} />
        </Group>
        <Group title="Status">
          <SwatchGrid tokens={statusColors} />
        </Group>
        <Group title="Pastel pairs">
          <div className="grid grid-cols-2 gap-4 tablet:grid-cols-4">
            {pastelPairs.map((pair) => (
              <div
                key={pair.name}
                className="flex h-20 flex-col justify-between rounded-[10px] p-3"
                style={{ background: pair.light, color: pair.dark }}
              >
                <span className="ds-ps">{pair.name}</span>
                <span className="ds-pxxs">
                  {pair.light} / {pair.dark}
                </span>
              </div>
            ))}
          </div>
        </Group>
        <Group title="Tags">
          <div className="flex flex-wrap gap-2">
            {tagTones.map((tone) => (
              <Tag key={tone} tone={tone}>
                {tone}
              </Tag>
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="typography"
        label="Typography"
        title="Three families, fourteen styles"
        description="The display serif is used small, never bold. Body copy stays between 12 and 15 pixels with a slightly open +0.02em tracking, which is what gives the pages their even, technical texture."
      >
        <Group title="Families">
          <div className="flex flex-col">
            {fontFamilies.map((family) => (
              <div
                key={family.role}
                className="flex flex-col gap-2 border-b border-(--ds-line) py-5 first:border-t"
              >
                <span
                  className="text-[34px] leading-[1.15] text-(--ds-ink)"
                  style={{
                    fontFamily: familyStyles[family.role],
                    letterSpacing:
                      family.role === "Display" ? "-0.03em" : undefined,
                  }}
                >
                  {family.substitute}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="ds-pm text-(--ds-ink)">{family.role}</span>
                  <span className="ds-mono text-(--ds-tertiary)">
                    {family.variable}
                  </span>
                  <span className="ds-ps text-(--ds-muted)">
                    stands in for {family.source}
                  </span>
                </div>
                <p className="ds-ps text-(--ds-muted)">{family.use}</p>
              </div>
            ))}
          </div>
        </Group>
        <Group title="Scale">
          <div className="flex flex-col">
            {typeScale.map((style) => (
              <div
                key={style.name}
                className="flex flex-col gap-1.5 border-b border-(--ds-line) py-4 first:border-t"
              >
                <span className={cn(style.className, "text-(--ds-ink)")}>
                  {style.sample}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                  <span className="ds-ps text-(--ds-muted-2)">
                    {style.name}
                  </span>
                  <span className="ds-mono self-center text-(--ds-tertiary)">
                    .{style.className}
                  </span>
                  <span className="ds-ps text-(--ds-tertiary)">
                    {style.family} · {style.size} / {style.lineHeight} ·{" "}
                    {style.weight} · {style.tracking}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="layout"
        label="Layout"
        title="One narrow column between two rails"
        description="Spacing follows a 4px base. Content sits in an 800px column framed by hairlines, with 24px gutters on mobile and 32px on desktop. Sections are separated by padding, never by rules."
      >
        <Group title="Spacing">
          <div className="flex flex-col border-t border-(--ds-line)">
            {spacing.map((step) => (
              <SpecRow
                key={step.name}
                name={step.name}
                value={`${step.value}px`}
                use={step.use}
              >
                <span className="flex w-32 shrink-0 items-center">
                  <span
                    className="h-2 rounded-[2px] bg-(--ds-blue)"
                    style={{ width: step.value }}
                  />
                </span>
              </SpecRow>
            ))}
          </div>
        </Group>
        <Group title="Frame">
          <div className="flex flex-col border-t border-(--ds-line)">
            {layout.map((item) => (
              <SpecRow
                key={item.name}
                name={item.name}
                value={item.value}
                use={item.use}
              />
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="shape"
        label="Shape"
        title="Soft corners, borders before shadows"
        description="Radii grow with the size of the surface. Flat fills and 1px lines do most of the separating; layered shadows are reserved for things that float."
      >
        <Group title="Radius">
          <div className="grid grid-cols-3 gap-4 tablet:grid-cols-7">
            {radii.map((radius) => (
              <div key={radius.name} className="flex flex-col gap-2">
                <div
                  className="aspect-square border border-(--ds-line) bg-(--ds-card)"
                  style={{ borderRadius: radius.value }}
                />
                <div className="flex flex-col">
                  <span className="ds-ps text-(--ds-ink)">{radius.name}</span>
                  <span className="ds-mono text-(--ds-tertiary)">
                    {radius.value}
                  </span>
                  <span className="ds-pxs text-(--ds-muted)">{radius.use}</span>
                </div>
              </div>
            ))}
          </div>
        </Group>
        <Group title="Elevation">
          <div className="grid grid-cols-2 gap-6 rounded-[14px] bg-(--ds-subtle) p-6 tablet:grid-cols-4">
            {shadows.map((shadow) => (
              <div
                key={shadow.name}
                className="flex h-24 flex-col justify-end rounded-[12px] bg-(--ds-page) p-3"
                style={{ boxShadow: `var(${shadow.variable})` }}
              >
                <span className="ds-ps text-(--ds-ink)">{shadow.name}</span>
                <span className="ds-pxxs text-(--ds-tertiary)">
                  {shadow.variable}
                </span>
              </div>
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="motion"
        label="Motion"
        title="Fast, and only in response"
        description="Nothing moves on its own. Presses scale to 0.98 in 150ms, hover states shift brightness by a few percent, and the list highlight glides after the pointer."
      >
        <Group title="Easing">
          <div className="flex flex-col border-t border-(--ds-line)">
            {motion.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-1 border-b border-(--ds-line) py-3 tablet:flex-row tablet:items-center tablet:gap-4"
              >
                <span className="ds-pm w-20 shrink-0 text-(--ds-ink)">
                  {item.name}
                </span>
                <span className="ds-mono text-(--ds-tertiary)">
                  {item.curve} · {item.duration}
                </span>
                <span className="ds-ps min-w-0 flex-1 text-(--ds-muted) tablet:text-right">
                  {item.use}
                </span>
              </div>
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="imagery"
        label="Imagery"
        title="Snapshots, not stock"
        description="Photography looks like a roll of film someone on the team shot on the way to work: grainy, faded, off-centre and quiet. It supplies the only warmth on an otherwise grey page."
      >
        <Group title="Principles">
          <div className="grid gap-x-8 gap-y-6 tablet:grid-cols-2">
            {imageryPrinciples.map((principle) => (
              <div key={principle.name} className="flex flex-col gap-1">
                <span className="ds-pm-medium text-(--ds-ink)">
                  {principle.name}
                </span>
                <p className="ds-pm text-pretty text-(--ds-muted)">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </Group>
        <Group title="Cover">
          <CoverImage src={coverImages[0].image} title={coverImages[0].cover} />
          <p className="ds-ps text-(--ds-muted)">
            A quiet photo, darkened by 25% black, with the title set in the
            display face and sized in container units so it scales with the
            card.
          </p>
        </Group>
        <Group title="Gallery strip">
          <div className="-mx-6 laptop:-mx-8">
            <PhotoStrip photos={[...galleryImages]} />
          </div>
          <p className="ds-ps text-(--ds-muted)">
            Fixed 280px height, natural widths, mixed square, portrait and
            landscape crops. Scrolls sideways and bleeds past the column.
          </p>
        </Group>
        <Group title="Treatment">
          <div className="flex flex-col border-t border-(--ds-line)">
            {imageTreatments.map((item) => (
              <SpecRow
                key={item.name}
                name={item.name}
                value={item.value}
                use={item.use}
              />
            ))}
          </div>
        </Group>
      </Section>

      <Section
        id="components"
        label="Components"
        title="A small kit of parts"
        description="Each piece is deliberately compact. Buttons are barely taller than a line of text, labels hang off the column edge, and full-width rows replace big call-to-action blocks."
      >
        <Specimen title="Buttons" className="gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <DsButton>Sign up</DsButton>
            <DsButton variant="secondary">Talk to sales</DsButton>
            <DsButton data-focus="true">Focused</DsButton>
          </div>
          <p className="ds-ps text-(--ds-muted)">
            14px text, 2px × 8px padding, 6px radius, four-stop vertical
            gradient with a 1px border.
          </p>
        </Specimen>

        <Specimen title="Section label" className="-mx-6 laptop:-mx-8">
          <SectionLabel>InfiniBand</SectionLabel>
        </Specimen>

        <Specimen title="Heading with anchor">
          <AnchorHeading id="components">
            Hover to reveal the anchor
          </AnchorHeading>
        </Specimen>

        <Specimen title="Inline link and code">
          <p className="ds-pl text-(--ds-muted)">
            Install <span className="ds-inline-code">bun</span>, then{" "}
            <a className="ds-inline-link" href="#components">
              read the setup notes
            </a>{" "}
            before running anything.
          </p>
        </Specimen>

        <Specimen title="Navigation" className="gap-7 tablet:flex-row">
          <ul className="flex w-40 flex-col gap-0.5">
            <li>
              <a
                href="#components"
                className="ds-nav inline-block text-(--ds-ink-strong)"
              >
                Home
              </a>
            </li>
            {["About", "News", "Docs", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href="#components"
                  className="ds-nav inline-block text-(--ds-secondary) transition-colors hover:text-(--ds-ink-strong)"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <StatusDot>All systems normal</StatusDot>
            <StatusDot color="var(--ds-status-degraded)">
              Degraded performance
            </StatusDot>
            <StatusDot color="var(--ds-status-outage)">Outage</StatusDot>
          </div>
        </Specimen>

        <Specimen
          title="Stat with tag"
          className="flex-row flex-wrap gap-x-8 gap-y-3"
        >
          <Stat label="Realized price" value="$4.29" unit="/gpu/hr">
            <span className="ml-1">
              <Tag tone="red">↑ 43%</Tag>
            </span>
          </Stat>
          <Stat label="Reserved price" value="$3.00" unit="/gpu/hr">
            <span className="ml-1">
              <Tag tone="green">↓ 12%</Tag>
            </span>
          </Stat>
        </Specimen>

        <Specimen title="Row links" className="gap-3 laptop:flex-row">
          <RowLink href="#components">Copy install command</RowLink>
          <RowLink href="#components">Read the docs</RowLink>
        </Specimen>

        <Specimen title="Terminal">
          <Terminal title="site — -zsh — 80×24" lines={[...terminalLines]} />
        </Specimen>

        <Specimen title="Text field" className="max-w-sm">
          <TextField label="Email" type="email" placeholder="you@example.com" />
        </Specimen>

        <Specimen
          title="Article cards"
          className="grid gap-8 tablet:grid-cols-3 tablet:gap-5"
        >
          {coverImages.map((item) => (
            <NewsCard key={item.title} {...item} />
          ))}
        </Specimen>

        <Specimen title="List with gliding highlight">
          <HoverList>
            {listRows.map((row) => (
              <button
                key={row.title}
                type="button"
                className="ds-list-row ds-focus-ring"
              >
                <span className="truncate">{row.title}</span>
                <span className="ds-list-row-meta">{row.meta}</span>
              </button>
            ))}
          </HoverList>
        </Specimen>

        <Specimen title="Footer columns" className="-mx-6 laptop:-mx-8">
          <div className="flex bg-(--ds-subtle)">
            {[
              { label: "Company", links: ["Home", "About", "Contact"] },
              { label: "Resources", links: ["Docs", "FAQ", "Changelog"] },
              { label: "Legal", links: ["Terms", "Privacy"] },
            ].map((column) => (
              <div
                key={column.label}
                className="flex flex-1 flex-col gap-6 border-l border-(--ds-line-strong) py-10 first:border-l-0"
              >
                <SectionLabel>{column.label}</SectionLabel>
                <div className="flex flex-col gap-1 pl-6 laptop:pl-8">
                  {column.links.map((link) => (
                    <a
                      key={link}
                      href="#components"
                      className="ds-nav w-fit text-(--ds-muted-2) transition-colors hover:text-(--ds-ink-strong)"
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Specimen>
      </Section>
    </>
  );
}
