import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllRecaps, getRecap } from "@/lib/recaps";
import { site, weekly } from "@/lib/site";
import { SharePhoto } from "@/components/share-photo";

/**
 * The page a shared link lands on. Social networks build their preview from
 * the page's image, so each photo needs a URL of its own.
 */
interface PhotoPageProps {
  params: Promise<{ slug: string; photo: string }>;
}

export function generateStaticParams(): { slug: string; photo: string }[] {
  return getAllRecaps().flatMap((r) =>
    r.photos.flatMap((p, i) =>
      p.kind === "photo" ? [{ slug: r.slug, photo: String(i + 1) }] : []
    )
  );
}

export const dynamicParams = false;

async function load(params: PhotoPageProps["params"]) {
  const { slug, photo } = await params;
  const recap = getRecap(slug);
  const media = recap?.photos[Number(photo) - 1];
  return recap && media ? { recap, media, path: `/meetups/${slug}/${photo}` } : null;
}

export async function generateMetadata({ params }: PhotoPageProps): Promise<Metadata> {
  const found = await load(params);
  if (!found) return {};
  const { recap, media, path } = found;
  const title = `${recap.title} · Thimphu Tech Meet`;
  const images = [{ url: media.src, alt: media.alt }];

  return {
    title: `${recap.title}: photo`,
    description: media.caption,
    // The recap page is the one to index; this one exists to be shared.
    robots: { index: false, follow: true },
    openGraph: {
      type: "article",
      siteName: site.name,
      title,
      description: media.caption,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description: media.caption, images },
  };
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const found = await load(params);
  if (!found) notFound();
  const { recap, media, path } = found;

  return (
    <section>
      <div className="wrap">
        <article className="article">
          <Link href={`/meetups/${recap.slug}`} className="back">
            ← All photos from this session
          </Link>
          <h1>{recap.title}</h1>
          <figure className="recap-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.src} alt={media.alt} />
            <figcaption>{media.caption}</figcaption>
            <SharePhoto
              src={media.src}
              alt={media.alt}
              title={recap.title}
              venue={recap.venue}
              url={`${site.url}${path}`}
            />
          </figure>

          <aside className="share-prompt">
            <b>Come build with us.</b> We meet {weekly.day.replace("Every", "every")}, {weekly.time}, at the{" "}
            <a href={weekly.map} target="_blank" rel="noopener noreferrer">
              {weekly.place}
            </a>{" "}
            in Thimphu.
          </aside>
        </article>
      </div>
    </section>
  );
}
