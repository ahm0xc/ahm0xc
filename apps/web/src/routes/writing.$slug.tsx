import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { formatDate } from "date-fns";

import { PageHeader } from "~/components/design-system/primitives";
import { MdxArticle } from "~/components/mdx-article";
import { Toc } from "~/components/toc";
import { loadWriting, loadWritingSlugs } from "~/lib/route-content";

export const Route = createFileRoute("/writing/$slug")({
  loader: async ({ params }) => {
    const slugs = await loadWritingSlugs();
    if (!slugs.includes(params.slug)) throw notFound();
    return loadWriting({ data: { slug: params.slug } });
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.frontmatter.title ?? "Writing | ahm0xc" },
      ...(loaderData?.frontmatter.description
        ? [{ name: "description", content: loaderData.frontmatter.description }]
        : []),
      ...(loaderData
        ? [
            { property: "og:title", content: loaderData.frontmatter.title },
            {
              property: "og:description",
              content: loaderData.frontmatter.description ?? "",
            },
            {
              property: "og:image",
              content: `/og?title=${encodeURIComponent(loaderData.frontmatter.title)}`,
            },
          ]
        : []),
    ],
    links: loaderData
      ? [
          {
            rel: "canonical",
            href: `https://www.ahm0xc.me/writing/${loaderData.slug}`,
          },
        ]
      : [],
  }),
  component: WritingArticle,
});

function WritingArticle() {
  const { html, frontmatter, toc } = Route.useLoaderData();

  return (
    <>
      <PageHeader
        title={frontmatter.title}
        back={
          <Link
            to="/writing"
            className="ds-nav w-fit text-(--ds-secondary) transition-colors hover:text-(--ds-ink-strong)"
          >
            ← Writing
          </Link>
        }
      >
        <p className="ds-ps text-(--ds-tertiary)">
          {formatDate(new Date(frontmatter.date), "d MMMM yyyy")} · By{" "}
          <Link
            to="/"
            className="transition-colors hover:text-(--ds-ink-strong)"
          >
            Ahmed
          </Link>
        </p>
      </PageHeader>
      <div className="px-6 laptop:px-8">
        <MdxArticle className="ds-prose prose" html={html} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-full hidden w-[224px] pt-32 pb-28 pl-7 desktop:block">
        <Toc items={toc} className="pointer-events-auto sticky top-24" />
      </div>
    </>
  );
}
