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
  const names = recap.guests.map((g) => g.name).join(", ");
  const description = [
    recap.summary,
    names && `With ${names}.`,
    recap.venue && `At ${recap.venue}.`,
  ]
    .filter(Boolean)
    .join(" ");
  const cover = recap.photos.find((p) => p.kind === "photo");
  const images = cover ? [{ url: cover.src, alt: cover.alt }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: `/events/${slug}` },
    openGraph: {
      type: "article",
      siteName: site.name,
      title,
      description,
      url: `/events/${slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function RecapPage({ params }: RecapPageProps) {
  const { slug } = await params;
  const recap = getRecap(slug);
  if (!recap) notFound();

  const { title, date, format, venue, summary, guests, talks, topics, photos, writeUp } = recap;

  return (
    <section>
      <div className="wrap">
        <article className="article">
          <Link href="/events" className="back">
            ← All events
          </Link>

          <div className="eyebrow">{format} · Photo recap</div>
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

          {guests.length > 0 && (
            <ul>
              {guests.map((g) => (
                <li key={g.name}>
                  <b>{g.name}</b>
                  {g.role && `, ${g.role}`}
                </li>
              ))}
            </ul>
          )}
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
            <b>Were you there?</b> Share or download your photo at full resolution.
            The caption and a link back to thimphutechmeet.com come filled in.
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
                  title={title}
                  caption={`${title} with ${site.name}${venue ? ` at ${venue}` : ""}.`}
                  url={`${site.url}/events/${slug}#photo-${i + 1}`}
                />
              )}
            </figure>
          ))}
        </article>
      </div>
    </section>
  );
}
