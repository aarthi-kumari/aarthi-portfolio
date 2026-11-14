import { SectionLabel } from "@/components/section/section-label";
import { formatDate } from "@/lib/utils";
import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { paginate, normalizePage } from "@/lib/pagination";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on software development, life, and more.",
  openGraph: {
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "Thoughts on software development, life, and more.",
  },
};

const PAGE_SIZE = 5;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;

  const posts = allPosts;
  const sortedPosts = [...posts].sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });

  const totalPages = Math.ceil(sortedPosts.length / PAGE_SIZE);
  const currentPage = normalizePage(pageParam, totalPages);
  const { items: paginatedPosts, pagination } = paginate(sortedPosts, {
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  return (
    <section id="blog" className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <SectionLabel
          as="h1"
          aside={
            <span className="text-xs text-muted-foreground">
              {sortedPosts.length} posts
            </span>
          }
        >
          Blog
        </SectionLabel>
        <p className="text-sm text-muted-foreground">
          Notes on shipping AI products, backend systems, and the decisions behind them.
        </p>
      </div>

      {paginatedPosts.length > 0 ? (
        <>
          <div className="grid gap-3">
            {paginatedPosts.map((post) => {
              const slug = post._meta.path.replace(/\.mdx$/, "");
              return (
                <Link
                  key={slug}
                  href={`/blog/${slug}`}
                  className="group flex flex-col gap-2 rounded-2xl border border-border p-5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <time
                    dateTime={post.publishedAt}
                    className="text-xs text-muted-foreground"
                  >
                    {formatDate(post.publishedAt)}
                  </time>
                  <p className="text-lg font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                    {post.title}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {post.summary}
                  </p>
                </Link>
              );
            })}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex flex-row items-center justify-between gap-3">
              <div className="text-sm text-muted-foreground">
                Page {pagination.page} of {pagination.totalPages}
              </div>
              <div className="flex gap-2 sm:justify-end">
                {pagination.hasPreviousPage ? (
                  <Link
                    href={`/blog?page=${pagination.page - 1}`}
                    className="flex h-8 w-fit items-center justify-center rounded-lg border border-border px-2 text-sm transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Previous
                  </Link>
                ) : (
                  <span className="flex h-8 w-fit cursor-not-allowed items-center justify-center rounded-lg border border-border px-2 text-sm opacity-50">
                    Previous
                  </span>
                )}
                {pagination.hasNextPage ? (
                  <Link
                    href={`/blog?page=${pagination.page + 1}`}
                    className="flex h-8 w-fit items-center justify-center rounded-lg border border-border px-2 text-sm transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Next
                  </Link>
                ) : (
                  <span className="flex h-8 w-fit cursor-not-allowed items-center justify-center rounded-lg border border-border px-2 text-sm opacity-50">
                    Next
                  </span>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border px-4 py-12">
          <p className="text-center text-muted-foreground">
            No blog posts yet. Check back soon!
          </p>
        </div>
      )}
    </section>
  );
}
