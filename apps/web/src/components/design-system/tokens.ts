export interface ColorToken {
  name: string;
  value: string;
  variable?: string;
  note?: string;
}

export interface TypeStyle {
  name: string;
  className: string;
  family: "Display" | "Sans" | "Mono";
  size: string;
  weight: number;
  lineHeight: string;
  tracking: string;
  sample: string;
}

export const surfaceColors: ColorToken[] = [
  { name: "page", value: "#FFFFFF", variable: "--ds-page", note: "Canvas" },
  {
    name: "subtle",
    value: "#F8F8F8",
    variable: "--ds-subtle",
    note: "Footer band",
  },
  {
    name: "card",
    value: "#F2F2F3",
    variable: "--ds-card",
    note: "Cards, labels, code",
  },
  {
    name: "card-hover",
    value: "#ECECEE",
    variable: "--ds-card-hover",
    note: "Hovered card",
  },
  { name: "field", value: "#F3F3F5", variable: "--ds-field", note: "Inputs" },
  {
    name: "line",
    value: "#ECECEE",
    variable: "--ds-line",
    note: "Borders, dividers",
  },
  {
    name: "line-strong",
    value: "#E7E7E9",
    variable: "--ds-line-strong",
    note: "Column rules",
  },
  {
    name: "hairline",
    value: "#0000000F",
    variable: "--ds-hairline",
    note: "6% black frame",
  },
];

export const textColors: ColorToken[] = [
  {
    name: "ink-strong",
    value: "#201F23",
    variable: "--ds-ink-strong",
    note: "Active nav, hover",
  },
  {
    name: "ink",
    value: "#2C2B31",
    variable: "--ds-ink",
    note: "Headings, body",
  },
  {
    name: "muted-2",
    value: "#6E6E6E",
    variable: "--ds-muted-2",
    note: "Labels, row links",
  },
  {
    name: "muted",
    value: "#767676",
    variable: "--ds-muted",
    note: "Paragraphs",
  },
  {
    name: "secondary",
    value: "#8F8F91",
    variable: "--ds-secondary",
    note: "Idle nav",
  },
  {
    name: "tertiary",
    value: "#A2A2A2",
    variable: "--ds-tertiary",
    note: "Meta, captions",
  },
  {
    name: "faint",
    value: "#B3B3B3",
    variable: "--ds-faint",
    note: "Eyebrows",
  },
  {
    name: "rule",
    value: "#C6C6C6",
    variable: "--ds-rule",
    note: "Label accent rule",
  },
];

export const lightRamp: ColorToken[] = [
  { name: "light-100", value: "#F8F8F8" },
  { name: "light-200", value: "#F4F4F5" },
  { name: "light-300", value: "#F2F2F3" },
  { name: "light-400", value: "#ECECEE" },
  { name: "light-500", value: "#E7E7E9" },
  { name: "light-600", value: "#DFDFE2" },
];

export const darkRamp: ColorToken[] = [
  { name: "dark-100", value: "#C6C6C6" },
  { name: "dark-200", value: "#B3B3B3" },
  { name: "dark-300", value: "#A2A2A2" },
  { name: "dark-500", value: "#767676" },
  { name: "dark-600", value: "#6E6E6E" },
  { name: "dark-800", value: "#2C2B31" },
  { name: "dark-900", value: "#201F23" },
];

export const accentColors: ColorToken[] = [
  { name: "link", value: "#3030D7", note: "Links, accent-color" },
  { name: "blue", value: "#2B80FF", note: "Status dot, highlights" },
  { name: "focus", value: "#3B82F6", note: "Focus ring" },
  { name: "button-top", value: "#6B91FF", note: "Primary gradient edge" },
  { name: "button-core", value: "#386BFF", note: "Primary gradient core" },
];

export const statusColors: ColorToken[] = [
  { name: "operational", value: "#59C940" },
  { name: "degraded", value: "#E0A22E" },
  { name: "outage", value: "#E04848" },
  { name: "maintenance", value: "#5B8DEF" },
];

export const pastelPairs = [
  { name: "fog", light: "#E2E8EF", dark: "#55677A" },
  { name: "aqua", light: "#E8F0EF", dark: "#527176" },
  { name: "tan", light: "#F8F0E1", dark: "#6C5B47" },
  { name: "pink", light: "#FBF2F6", dark: "#B04A59" },
] as const;

export const tagTones = ["neutral", "red", "green", "blue", "orange"] as const;

export type TagTone = (typeof tagTones)[number];

export const typeScale: TypeStyle[] = [
  {
    name: "h1",
    className: "ds-h1",
    family: "Display",
    size: "26px",
    weight: 400,
    lineHeight: "1.3",
    tracking: "-0.03em",
    sample: "A calm system for dense information",
  },
  {
    name: "h3",
    className: "ds-h3",
    family: "Display",
    size: "19 / 22px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "-0.02em",
    sample: "Serif headings set small and tight",
  },
  {
    name: "h4",
    className: "ds-h4",
    family: "Display",
    size: "17px",
    weight: 400,
    lineHeight: "1.4",
    tracking: "-0.01em",
    sample: "Minor heading inside a card",
  },
  {
    name: "p-xxl",
    className: "ds-pxxl",
    family: "Sans",
    size: "19px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.01em",
    sample: "Lead paragraph for long-form pages",
  },
  {
    name: "input",
    className: "ds-input",
    family: "Sans",
    size: "16px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Text typed into a field",
  },
  {
    name: "p-l",
    className: "ds-pl",
    family: "Sans",
    size: "15px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Default body copy under every heading",
  },
  {
    name: "p-m",
    className: "ds-pm",
    family: "Sans",
    size: "14px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Buttons, navigation and supporting copy",
  },
  {
    name: "p-m-medium",
    className: "ds-pm-medium",
    family: "Sans",
    size: "14px",
    weight: 500,
    lineHeight: "1.3",
    tracking: "0.02em",
    sample: "Emphasised supporting copy",
  },
  {
    name: "p-s",
    className: "ds-ps",
    family: "Sans",
    size: "12px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Section labels, dates and status text",
  },
  {
    name: "p-xs",
    className: "ds-pxs",
    family: "Sans",
    size: "11px",
    weight: 400,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Chart axes and fine print",
  },
  {
    name: "p-xs-medium",
    className: "ds-pxs-medium",
    family: "Sans",
    size: "11px",
    weight: 500,
    lineHeight: "1.5",
    tracking: "0.02em",
    sample: "Emphasised fine print",
  },
  {
    name: "p-xxs",
    className: "ds-pxxs",
    family: "Sans",
    size: "10px",
    weight: 400,
    lineHeight: "1.4",
    tracking: "0.03em",
    sample: "Smallest legible annotation",
  },
  {
    name: "mono",
    className: "ds-mono",
    family: "Mono",
    size: "11px",
    weight: 400,
    lineHeight: "1.4",
    tracking: "0.02em",
    sample: "bun run check-types",
  },
];

export const fontFamilies = [
  {
    role: "Display",
    variable: "--ds-font-display",
    source: "ABC Otto",
    substitute: "Source Serif 4",
    use: "Headings only, always weight 400 with negative tracking",
  },
  {
    role: "Sans",
    variable: "--ds-font-sans",
    source: "ABC Diatype",
    substitute: "Geist",
    use: "Everything else, weights 400 / 500 / 700 with +0.02em tracking",
  },
  {
    role: "Mono",
    variable: "--ds-font-mono",
    source: "ABC Diatype Mono",
    substitute: "Geist Mono",
    use: "Terminal, inline code and heading anchors",
  },
] as const;

export const radii = [
  { name: "2xs", value: "2px", use: "Inline link, inline code" },
  { name: "xs", value: "6px", use: "Buttons" },
  { name: "sm", value: "8px", use: "List rows" },
  { name: "md", value: "10px", use: "Row links" },
  { name: "lg", value: "12px", use: "Media cards" },
  { name: "xl", value: "14px", use: "Terminal, news cover" },
  { name: "full", value: "9999px", use: "Tags, dots" },
] as const;

export const spacing = [
  { name: "0.5", value: 2, use: "Nav item gap, button padding-y" },
  { name: "1.5", value: 6, use: "Icon gap" },
  { name: "2", value: 8, use: "Button padding-x" },
  { name: "3", value: 12, use: "Button group gap" },
  { name: "4", value: 16, use: "Heading to paragraph" },
  { name: "6", value: 24, use: "Gutter (mobile), paragraph stack" },
  { name: "8", value: 32, use: "Gutter (desktop), label to heading" },
  { name: "12", value: 48, use: "Section padding-y" },
  { name: "32", value: 128, use: "Page top padding" },
] as const;

export const layout = [
  { name: "Shell", value: "1248px", use: "Sidebar + content + mirror rail" },
  { name: "Sidebar", value: "224px", use: "Sticky nav rail, each side" },
  { name: "Content", value: "800px", use: "Main column" },
  { name: "Breakpoint", value: "1024px", use: "Sidebar appears" },
] as const;

export const shadows = [
  { name: "card", variable: "--ds-shadow-card" },
  { name: "tooltip", variable: "--ds-shadow-tooltip" },
  { name: "flyout", variable: "--ds-shadow-flyout" },
  { name: "modal", variable: "--ds-shadow-modal" },
] as const;

export const motion = [
  {
    name: "press",
    variable: "--ds-ease-press",
    curve: "cubic-bezier(0.22, 1, 0.36, 1)",
    duration: "150ms",
    use: "Button press, focus ring",
  },
  {
    name: "slide",
    variable: "--ds-ease-slide",
    curve: "cubic-bezier(0.32, 0.72, 0, 1)",
    duration: "320ms",
    use: "List highlight following the pointer",
  },
  {
    name: "pop",
    variable: "--ds-ease-pop",
    curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    duration: "160ms",
    use: "Chips entering",
  },
  {
    name: "standard",
    variable: "--ds-ease-standard",
    curve: "cubic-bezier(0.4, 0, 0.2, 1)",
    duration: "150ms",
    use: "Colour transitions",
  },
] as const;

const imageBase = "/assets/design-system";

export const coverImages = [
  {
    image: `${imageBase}/coast.webp`,
    cover: "Notes on\nbuilding in public",
    title: "Notes on building in public",
    date: "December 15, 2026",
  },
  {
    image: `${imageBase}/sky.webp`,
    cover: "Small tools,\nsharp edges",
    title: "Small tools, sharp edges",
    date: "December 14, 2026",
  },
  {
    image: `${imageBase}/desk.webp`,
    cover: "What a design\nsystem is for",
    title: "What a design system is for",
    date: "December 10, 2026",
  },
] as const;

export const galleryImages = [
  {
    src: `${imageBase}/bridge.webp`,
    alt: "Bridge tower rising out of low fog",
    ratio: "1 / 1",
  },
  {
    src: `${imageBase}/car.webp`,
    alt: "Dry hillside seen from a car's back seat",
    ratio: "3 / 4",
  },
  {
    src: `${imageBase}/studio.webp`,
    alt: "Three people around a monitor in a sunlit studio",
    ratio: "1 / 1",
  },
  {
    src: `${imageBase}/coast.webp`,
    alt: "Coastal headland seen through a car window",
    ratio: "3 / 2",
  },
  {
    src: `${imageBase}/desk.webp`,
    alt: "Desk by a window in late afternoon light",
    ratio: "3 / 2",
  },
] as const;

export const imageryPrinciples = [
  {
    name: "Film, not stock",
    detail:
      "35mm snapshot look: visible grain, soft focus, slightly under-exposed shadows. Nothing glossy, nothing rendered.",
  },
  {
    name: "Faded palette",
    detail:
      "Dusty teal skies, straw yellows, warm browns. Saturation stays low so photos sit beside the grey UI without shouting.",
  },
  {
    name: "Shot from inside",
    detail:
      "Car windows, door frames and poles are left blurred in the foreground. The frame is found, never staged.",
  },
  {
    name: "Mostly empty",
    detail:
      "Subjects are small and off-centre with large areas of sky, fog or wall, which leaves room for a title on top.",
  },
  {
    name: "People unposed",
    detail:
      "Seen from behind or mid-task, in natural light. No eye contact, no portraits, no smiling at the camera.",
  },
  {
    name: "Place over product",
    detail:
      "Landscapes, weather and the workplace stand in for the product. No screenshots, diagrams or illustrations in photos.",
  },
] as const;

export const imageTreatments = [
  { name: "Cover ratio", value: "16 / 9", use: "Article covers, object-cover" },
  { name: "Cover radius", value: "14px", use: "Covers" },
  { name: "Overlay", value: "black 25%", use: "Under the cover title" },
  {
    name: "Cover title",
    value: "6cqw",
    use: "Display, 1.08 leading, -0.025em, white, centred",
  },
  { name: "Hover", value: "0.96", use: "Brightness, 200ms" },
  { name: "Strip height", value: "280px", use: "Gallery, natural widths" },
  { name: "Strip radius", value: "12px", use: "Gallery photos, 16px gap" },
  { name: "Placeholder", value: "card", use: "Grey fill while loading" },
] as const;
