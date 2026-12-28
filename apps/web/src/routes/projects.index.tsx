import { Link, createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "~/components/design-system/primitives";
import { loadProjects } from "~/lib/route-content";

export const Route = createFileRoute("/projects/")({
  loader: () => loadProjects(),
  head: () => ({
    meta: [
      { title: "Projects | ahm0xc" },
      { name: "description", content: "A collection of my projects" },
      { property: "og:title", content: "Projects | ahm0xc" },
      { property: "og:description", content: "A collection of my projects" },
      { property: "og:image", content: "/og?title=Projects%20%7C%20ahm0xc" },
    ],
    links: [{ rel: "canonical", href: "https://www.ahm0xc.me/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const projects = Route.useLoaderData();

  return (
    <>
      <PageHeader title="Projects">
        <p>A collection of my projects.</p>
      </PageHeader>
      <ul className="grid gap-x-5 gap-y-10 px-6 pt-4 tablet:grid-cols-2 laptop:px-8">
        {projects.map((project) => (
          <li key={project.slug} className="min-w-0">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="group flex h-full flex-col gap-4 rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--ds-ink)"
            >
              <div className="aspect-video w-full overflow-clip rounded-[14px] bg-(--ds-card)">
                <img
                  src={project.frontmatter.banner.replace(
                    "/assets/project/",
                    "/assets/project/mini-"
                  )}
                  className="size-full object-cover transition-[filter] duration-200 group-hover:brightness-[0.96]"
                  loading="lazy"
                  alt=""
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="ds-ps text-(--ds-muted)">
                  {project.frontmatter.type},{" "}
                  {new Date(project.frontmatter.dateStart).getFullYear()}
                </span>
                <h2 className="ds-pl text-(--ds-ink) transition-colors group-hover:text-(--ds-ink-strong)">
                  {project.frontmatter.name}
                </h2>
                <p className="ds-pm text-pretty text-(--ds-muted)">
                  {project.frontmatter.shortDescription}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
