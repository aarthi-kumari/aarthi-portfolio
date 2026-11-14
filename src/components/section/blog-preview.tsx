import { SectionLabel } from "@/components/section/section-label";
import { formatDate } from "@/lib/utils";
import { allPosts } from "content-collections";
import Link from "next/link";

const POST_TAGS: Record<string, string> = {
  "building-nodebase": "AI",
  "inngest-background-jobs": "Backend",
  "gst-irn-invoice-flows": "Systems",
};

function readingMinutes(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export default function BlogPreview() {
  const posts = [...allPosts]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section id="blog" className="scroll-mt-8 flex flex-col gap-4">
      <SectionLabel
        aside={
          <Link
            href="/blog"
            className="shrink-0 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            All posts
          </Link>
        }
      >
        Latest from the blog
      </SectionLabel>
      <div className="grid gap-3 sm:grid-cols-2">
        {posts.map((post) => {
          const slug = post._meta.path.replace(/\.mdx$/, "");
          const tag = POST_TAGS[slug] ?? "Note";

          return (
            <Link
              key={slug}
              href={`/blog/${slug}`}
              className="group flex flex-col gap-3 rounded-2xl border border-border p-5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:last:odd:col-span-2"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span>{readingMinutes(post.content)} min read</span>
                <span className="rounded-full border border-border px-2 py-0.5">
                  {tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline group-hover:underline-offset-4">
                {post.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {post.summary}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
