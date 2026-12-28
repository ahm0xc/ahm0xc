import { Link, createFileRoute } from "@tanstack/react-router";
import { formatDate } from "date-fns";

import { HoverList, PageHeader } from "~/components/design-system/primitives";
import { loadWritings } from "~/lib/route-content";

export const Route = createFileRoute("/writing/")({
  loader: () => loadWritings(),
  head: () => ({
    meta: [
      { title: "Writings | ahm0xc" },
      { name: "description", content: "A collection of my writings" },
      { property: "og:title", content: "Writings | ahm0xc" },
      { property: "og:description", content: "A collection of my writings" },
      { property: "og:image", content: "/og?title=Writings%20%7C%20ahm0xc" },
    ],
    links: [{ rel: "canonical", href: "https://www.ahm0xc.me/writing" }],
  }),
  component: WritingPage,
});

function WritingPage() {
  const writings = Route.useLoaderData();

  return (
    <>
      <PageHeader title="Writing">
        <p>
          Notes on databases, backends and the tools I try, by{" "}
          <Link to="/" className="ds-inline-link">
            Ahmed
          </Link>
          .
        </p>
      </PageHeader>
      <div className="px-6 pt-4 laptop:px-8">
        <HoverList>
          {writings
            .toSorted((a, b) =>
              b.frontmatter.date.localeCompare(a.frontmatter.date)
            )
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
                  {formatDate(new Date(writing.frontmatter.date), "d MMM yyyy")}
                </span>
              </Link>
            ))}
        </HoverList>
      </div>
    </>
  );
}
