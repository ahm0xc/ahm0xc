import {
  PageHeader,
  Section,
  Tag,
} from "~/components/design-system/primitives";
import { cn } from "~/lib/utils";

interface App {
  name: string;
  imageUrl: string;
  description: string;
  status?: undefined | "dropped" | "ongoing";
  link?: string;
}

const apps: App[] = [
  {
    name: "ChainOS",
    imageUrl: "/assets/apps/chainos.webp",
    description: "A lightweight, self-hosted workflow automation platform",
    link: "https://chainos.run",
  },
  {
    name: "Tahleel",
    imageUrl: "/assets/apps/tahleel.png",
    description: "A Quran reading app",
    link: "https://tahleel.ahm0xc.me/",
  },
  {
    name: "Kabo AI",
    imageUrl: "/assets/apps/kaboai.png",
    description: "AI Powered Food Scanner and Health Buddy",
    link: "https://kaboai.somossa.org",
  },
  {
    name: "Kagoj",
    imageUrl: "/assets/apps/kagoj.webp",
    description: "A minimal focus oriented ebook reader",
    status: undefined,
    link: "https://kagoj.vercel.app",
  },
  {
    name: "Quite Chat",
    imageUrl: "/assets/apps/quite-chat.webp",
    description: "An OSS, Fast Chat app.",
    status: undefined,
  },
  {
    name: "Negative",
    imageUrl: "/assets/apps/negative.webp",
    description: "A camera app with filter like black pro mist.",
    status: "ongoing",
  },
  {
    name: "Swipe Go",
    imageUrl: "/assets/apps/swipe-go.webp",
    description: "An ios app that lets you swipe and clean your media.",
    status: "ongoing",
  },
  {
    name: "Pakhi",
    imageUrl: "/assets/apps/pakhi.webp",
    description: "An ios app to block distractions.",
    status: "dropped",
  },
  {
    name: "Pygmalion",
    imageUrl: "/assets/apps/pygmalion.webp",
    description:
      "An AI Agent that can build minecraft builds and export as schematics.",
    status: "dropped",
  },
  {
    name: "Dumscroll",
    imageUrl: "/assets/apps/dumscroll.png",
    description: "An iOS app that prevents you from doomscrolling.",
    status: "dropped",
  },
];

const groups = [
  {
    id: "shipped",
    label: "Shipped",
    title: "Live and usable",
    apps: apps.filter((app) => !app.status),
  },
  {
    id: "in-progress",
    label: "In progress",
    title: "Being built",
    apps: apps.filter((app) => app.status === "ongoing"),
  },
  {
    id: "shelved",
    label: "Shelved",
    title: "Put down",
    apps: apps.filter((app) => app.status === "dropped"),
  },
];

function AppTile({ app }: { app: App }) {
  const content = (
    <>
      <img
        src={app.imageUrl}
        alt=""
        loading="lazy"
        className={cn(
          "size-14 rounded-[12px] object-cover shadow-[0_0_0_1px_var(--ds-hairline)]",
          app.status === "dropped" && "opacity-60 grayscale"
        )}
      />
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="ds-pl text-(--ds-ink)">{app.name}</span>
          {app.status === "ongoing" ? <Tag tone="blue">Soon</Tag> : null}
          {app.status === "dropped" ? <Tag>Dropped</Tag> : null}
        </div>
        <p className="ds-ps text-pretty text-(--ds-muted)">{app.description}</p>
      </div>
    </>
  );

  const className =
    "flex h-full flex-col gap-4 rounded-[12px] bg-(--ds-card) p-4";

  if (!app.link) return <div className={className}>{content}</div>;

  return (
    <a
      href={app.link}
      target="_blank"
      rel="noreferrer"
      className={cn(
        className,
        "ds-focus-ring transition-colors hover:bg-(--ds-card-hover)"
      )}
    >
      {content}
    </a>
  );
}

export default function AppsPage() {
  return (
    <>
      <PageHeader title="Wall of apps">
        <p>
          These are a collection of softwares that I built for me or as a part
          of my entrepreneurship.
        </p>
      </PageHeader>
      {groups.map((group) => (
        <Section
          key={group.id}
          id={group.id}
          label={group.label}
          title={group.title}
          className="gap-8"
        >
          <ul className="grid grid-cols-2 gap-3 tablet:grid-cols-3">
            {group.apps.map((app) => (
              <li key={app.name}>
                <AppTile app={app} />
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
