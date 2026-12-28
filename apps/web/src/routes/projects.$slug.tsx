import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { formatDate } from "date-fns";

import { PageHeader, Tag } from "~/components/design-system/primitives";
import { MdxArticle } from "~/components/mdx-article";
import { loadProject, loadProjectSlugs } from "~/lib/route-content";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const slugs = await loadProjectSlugs();
    if (!slugs.includes(params.slug)) throw notFound();
    return loadProject({ data: { slug: params.slug } });
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.frontmatter.name ?? "Project | ahm0xc" },
      ...(loaderData?.frontmatter.shortDescription
        ? [
            {
              name: "description",
              content: loaderData.frontmatter.shortDescription,
            },
          ]
        : []),
      ...(loaderData
        ? [
            { property: "og:title", content: loaderData.frontmatter.name },
            {
              property: "og:description",
              content: loaderData.frontmatter.shortDescription ?? "",
            },
            { property: "og:image", content: loaderData.frontmatter.banner },
          ]
        : []),
    ],
    links: loaderData
      ? [
          {
            rel: "canonical",
            href: `https://www.ahm0xc.me/projects/${loaderData.slug}`,
          },
        ]
      : [],
  }),
  component: ProjectPage,
});

function MetaBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="ds-pm text-(--ds-faint)">{title}</p>
      {children}
    </div>
  );
}

function ProjectPage() {
  const { html, frontmatter } = Route.useLoaderData();

  return (
    <>
      <PageHeader
        title={frontmatter.name}
        back={
          <Link
            to="/projects"
            className="ds-nav w-fit text-(--ds-secondary) transition-colors hover:text-(--ds-ink-strong)"
          >
            ← Projects
          </Link>
        }
      >
        <p>
          {frontmatter.type}, {new Date(frontmatter.dateStart).getFullYear()}
        </p>
      </PageHeader>
      <div className="px-6 laptop:px-8">
        <img
          src={frontmatter.banner}
          className="aspect-video w-full rounded-[14px] bg-(--ds-card) object-cover"
          alt=""
        />
      </div>
      <div className="mt-10 grid gap-8 px-6 tablet:grid-cols-[minmax(0,1fr)_200px] laptop:px-8">
        <div className="flex flex-col gap-8">
          <MetaBlock title="Overview">
            <div className="ds-pl flex flex-col gap-3 text-pretty text-(--ds-muted)">
              {frontmatter.overview.split("\\n").map((line, index) => (
                <p key={`${index}-${line}`}>{line}</p>
              ))}
            </div>
          </MetaBlock>
          {frontmatter.team && frontmatter.team.length > 1 && (
            <MetaBlock title="Team">
              <ul className="ds-pl flex flex-col gap-1 text-(--ds-muted)">
                {frontmatter.team.map((member) => {
                  const [name, href] = member.split("|");
                  return (
                    <li key={member}>
                      {href ? (
                        <a href={href} className="ds-inline-link">
                          {name}
                        </a>
                      ) : (
                        name
                      )}
                    </li>
                  );
                })}
              </ul>
            </MetaBlock>
          )}
        </div>
        <div className="flex flex-col gap-8">
          <MetaBlock title="Timeline">
            <p className="ds-pm text-(--ds-muted) tabular-nums">
              {formatDate(new Date(frontmatter.dateStart), "d MMM, yyyy")}
              {frontmatter.dateEnd && " — "}
              {frontmatter.dateEnd &&
                formatDate(new Date(frontmatter.dateEnd), "d MMM, yyyy")}
            </p>
          </MetaBlock>
          <MetaBlock title="Tools">
            <ul className="flex flex-wrap gap-1.5">
              {frontmatter.tools.map((tool) => (
                <li key={tool}>
                  <Tag>{tool}</Tag>
                </li>
              ))}
            </ul>
          </MetaBlock>
        </div>
      </div>
      <div className="mt-12 px-6 laptop:px-8">
        <MdxArticle className="ds-prose prose" html={html} />
      </div>
    </>
  );
}
