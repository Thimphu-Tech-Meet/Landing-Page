import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllRecaps, getRecap } from "@/lib/recaps";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";
import { SharePhoto } from "@/components/share-photo";

interface RecapPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getAllRecaps().map((r) => ({ slug: r.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RecapPageProps): Promise<Metadata> {
  const { slug } = await params;
  const recap = getRecap(slug);
  if (!recap) return {};

  const title = `${recap.title}: photo recap`;
  const description = [recap.summary, recap.venue && `At ${recap.venue}.`]
    .filter(Boolean)
    .join(" ");
  const cover = recap.photos.find((p) => p.kind === "photo");
  const images = cover ? [{ url: cover.src, alt: cover.alt }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `/meetups/${slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      title,
      description,
      url: `/meetups/${slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function RecapPage({ params }: RecapPageProps) {
  const { slug } = await params;
  const recap = getRecap(slug);
  if (!recap) notFound();

  const { anchor, title, date, venue, summary, talks, topics, photos, writeUp } = recap;

  return (
    <section>
      <div className="wrap">
        <article className="article">
          <Link href={`/meetups#${anchor}`} className="back">
            ← All meetups
          </Link>

          <div className="eyebrow">Meetup · Photo recap</div>
          <h1>{title}</h1>

          <div className="meta">
            <span>
              <b>
                <time dateTime={date}>{formatDate(date)}</time>
              </b>
            </span>
            {venue && <span>{venue}</span>}
          </div>

          <div className="prose">
            <p>{summary}</p>
          </div>

          {talks.length > 0 && (
            <ul>
              {talks.map((t) => (
                <li key={t.title}>{t.href ? <Link href={t.href}>{t.title} →</Link> : t.title}</li>
              ))}
            </ul>
          )}
          {topics.length > 0 && <p className="recap-topics">Topics: {topics.join(", ")}</p>}
          {writeUp && (
            <p>
              <Link className="btn" href={writeUp}>
                Read the write-up →
              </Link>
            </p>
          )}

          <aside className="share-prompt">
            <b>Spot yourself?</b> Tap “Post this photo” under it. Your post is already
            written; pick where to share it.
          </aside>

          {photos.map((p, i) => (
            <figure key={p.src} id={`photo-${i + 1}`} className="recap-photo">
              {p.kind === "video" ? (
                <video controls preload="metadata" playsInline aria-label={p.alt} src={p.src} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.src} alt={p.alt} loading={i === 0 ? "eager" : "lazy"} />
              )}
              <figcaption>{p.caption}</figcaption>
              {p.kind === "photo" && (
                <SharePhoto
                  src={p.src}
                  alt={p.alt}
                  title={title}
                  venue={venue}
                  url={`${site.url}/meetups/${slug}/${i + 1}`}
                />
              )}
            </figure>
          ))}
        </article>
      </div>
    </section>
  );
}
