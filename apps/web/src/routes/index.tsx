import { Link, createFileRoute } from "@tanstack/react-router";
import { formatDate } from "date-fns";

import {
  ArrowIcon,
  HoverList,
  PageHeader,
  RowLink,
  Section,
} from "~/components/design-system/primitives";
import { loadProjects, loadWritings } from "~/lib/route-content";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [projects, writings] = await Promise.all([
      loadProjects(),
      loadWritings(),
    ]);
    return { projects, writings };
  },
  component: HomePage,
});

const rowLinkClass = "ds-row-link ds-focus-ring ds-pl group";

function HomePage() {
  const { projects, writings } = Route.useLoaderData();

  return (
    <>
      <PageHeader title="Saif Ahmed">
        <p>Full-stack Developer &amp; Infrastructural Engineer.</p>
        <p>
          I'm Ahmed aka <span className="ds-inline-code">ahm0xc</span>,
          self-taught polyglot developer with expertise spanning web, mobile,
          desktop, and CLI applications. Experienced in building scalable
          infrastructure and architecting full-stack solutions from the ground
          up.
        </p>
        <p>
          Passionate about entrepreneurship and creating products that are fast
          and scalable. I have been coding since 2020, which has taught me
          invaluable lessons about building robust, scalable software.
        </p>
        <div className="flex items-center gap-3 pt-2">
          <a
            href="mailto:ahm0xc@proton.me"
            className="ds-button ds-button-primary"
          >
            Email me
          </a>
          <Link to="/apps" className="ds-button ds-button-secondary">
            See my apps
          </Link>
        </div>
      </PageHeader>

      <Section id="work" label="Work" title="Where I have worked">
        <div className="flex flex-col border-t border-(--ds-line)">
          {works.map((work) => (
            <div
              key={`${work.title}-${work.company}`}
              className="flex flex-col gap-0.5 border-b border-(--ds-line) py-3"
            >
              <div className="flex flex-col justify-between gap-x-4 tablet:flex-row tablet:items-baseline">
                <h3 className="ds-pl text-(--ds-ink)">
                  {work.title}, {work.company}
                </h3>
                <span className="ds-ps shrink-0 text-(--ds-tertiary) tabular-nums">
                  {work.startDate} — {work.endDate}
                </span>
              </div>
              <p className="ds-pm text-(--ds-muted)">{work.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        label="Projects"
        title="Things I have built"
        className="gap-8"
      >
        <HoverList>
          {projects.map((project) => (
            <Link
              key={project.slug}
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="ds-list-row ds-focus-ring"
            >
              <span className="shrink-0">{project.frontmatter.name}</span>
              <span className="ds-list-row-meta min-w-0 shrink truncate">
                {project.frontmatter.shortDescription}
              </span>
            </Link>
          ))}
        </HoverList>
        <Link to="/projects" className={rowLinkClass}>
          <span className="flex-1">See all projects</span>
          <ArrowIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <Section
        id="writing"
        label="Writing"
        title="Latest writing"
        className="gap-8"
      >
        <HoverList>
          {writings
            .toSorted((a, b) =>
              b.frontmatter.date.localeCompare(a.frontmatter.date)
            )
            .slice(0, 5)
            .map((writing) => (
              <Link
                key={writing.slug}
                to="/writing/$slug"
                params={{ slug: writing.slug }}
                className="ds-list-row ds-focus-ring"
              >
                <span className="min-w-0 truncate">
                  {writing.frontmatter.title}
                </span>
                <span className="ds-list-row-meta tabular-nums">
                  {formatDate(new Date(writing.frontmatter.date), "MMM yyyy")}
                </span>
              </Link>
            ))}
        </HoverList>
        <Link to="/writing" className={rowLinkClass}>
          <span className="flex-1">See all writing</span>
          <ArrowIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </Section>

      <Section
        id="contact"
        label="Contact"
        title="Get in touch"
        className="gap-8"
      >
        <p className="ds-pl text-(--ds-muted)">
          Reach me at{" "}
          <a className="ds-inline-link" href="mailto:ahm0xc@proton.me">
            ahm0xc@proton.me
          </a>
        </p>
        <div className="flex flex-col gap-3 laptop:flex-row">
          <RowLink href="https://x.com/ahm0xc" target="_blank" rel="noreferrer">
            Follow on X
          </RowLink>
          <RowLink
            href="https://www.linkedin.com/in/ahm0xc/"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn
          </RowLink>
        </div>
      </Section>
    </>
  );
}

const works = [
  {
    title: "Lead Mobile Developer",
    company: "Somossa LLC",
    description: "A app studio growing consumer apps.",
    startDate: "Aug 2025",
    endDate: "Now",
  },
  {
    title: "Full-stack Developer",
    company: "Jokuh LLC, NY",
    description: "A Private workspace with your own AI.",
    startDate: "Dec 2023",
    endDate: "Jul 2025",
  },
  {
    title: "Lead Mobile Developer",
    company: "DGA LLC, Germany",
    description: "Mobile app for a digital marketing agency.",
    startDate: "Oct 2024",
    endDate: "Feb 2025",
  },
  {
    title: "Backend Architect",
    company: "HelpSonic LLC. Germany",
    description: "Structured GPT Prompts for AI agents.",
    startDate: "Jul 2023",
    endDate: "Aug 2023",
  },
  {
    title: "Full-stack Developer",
    company: "LG Exports",
    description: "Financial management team for export businesses.",
    startDate: "Jan 2023",
    endDate: "Dec 2023",
  },
  {
    title: "Frontend Developer",
    company: "Grower Nursery",
    description: "Storefront for a nursery business.",
    startDate: "Apr 2022",
    endDate: "Nov 2022",
  },
];
