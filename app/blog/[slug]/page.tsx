import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, isEventPost } from "@/lib/posts";
import { mdxComponents, mdxOptions } from "@/components/mdx-components";
import { formatDate } from "@/lib/format";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Static Site Generation: every markdown file in /content becomes a
 * pre-rendered HTML page at build time. No runtime data fetching,
 * no database, no CMS — the fastest possible response.
 */
export function generateStaticParams(): { slug: string }[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Pages for slugs that don't exist return 404 instead of being
// generated on demand, keeping the build output deterministic.
export const dynamicParams = false;

/**
 * Per-post SEO built natively from the markdown frontmatter:
 * title, description, author, publish date, canonical URL,
 * plus Open Graph and Twitter card tags for link previews.
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const { title, description, author, date, link } = post.frontmatter;
  // Link previews use the post's first photo (SVG diagrams don't render there).
  // Event write-ups keep their existing previews.
  const photo = !isEventPost(post) && post.content.match(/!\[([^\]]*)\]\((\/[^)\s]+\.(?:jpe?g|png|webp))\)/i);
  const images = photo ? [{ url: photo[2], alt: photo[1] }] : undefined;

  return {
    title,
    description,
    authors: [{ name: author }],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: date,
      authors: [author],
      url: `/blog/${slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    // If the post points at an external resource, expose it to crawlers too.
    ...(link ? { other: { "external-link": link } } : {}),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { title, author, date, link, tags } = post.frontmatter;
  // Event write-ups sit under /events; everything else is an idea.
  const event = isEventPost(post);
  const kind = event ? "Event" : "Idea";
  const topic = tags?.find((t) => t.toLowerCase() !== kind.toLowerCase());
  const eyebrow = topic ? `${kind} · ${topic}` : kind;
  const backHref = event ? "/events" : "/ideas";
  const backLabel = event ? "← All events" : "← All ideas";
  const authorUrl = post.authorUrl;
  const handle = authorUrl?.split("/").pop();

  const authorName = authorUrl ? (
    <a href={authorUrl} target="_blank" rel="noopener noreferrer" title={`${author} on GitHub`}>
      <b>{author}</b>
    </a>
  ) : (
    <b>{author}</b>
  );

  return (
    <section>
      <div className="wrap">
        <article className="article">
          <Link href={backHref} className="back">
            {backLabel}
          </Link>

          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>

          <div className="meta">
            <span>By {authorName}</span>
            <span>
              <b>
                <time dateTime={date}>{formatDate(date)}</time>
              </b>
            </span>
            <span>{post.minutes} min read</span>
          </div>

          {link && (
            <aside className="linked">
              <span className="label">Linked resource</span>
              <a href={link} target="_blank" rel="noopener noreferrer">
                {link}
              </a>
            </aside>
          )}

          <div className="prose">
            {/* MDXRemote (RSC flavour) renders the markdown server-side.
                Typography comes from `.article .prose` in globals.css. */}
            <MDXRemote source={post.content} components={mdxComponents} options={mdxOptions} />
          </div>

          <div className="author">
            <i aria-hidden="true">{author.trim().charAt(0).toUpperCase()}</i>
            <div>
              {authorUrl ? (
                <a href={authorUrl} target="_blank" rel="noopener noreferrer">
                  <b>{author}</b>
                  <span className="handle">@{handle} on GitHub</span>
                </a>
              ) : (
                <b>{author}</b>
              )}
              <p>
                Member of Thimphu Tech Meet. This post was contributed as a
                markdown file and reviewed in the open.{" "}
                {event ? (
                  <Link href="/events">More events →</Link>
                ) : (
                  <Link href="/ideas">More ideas →</Link>
                )}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
