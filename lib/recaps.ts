import { getAllMeetups, type Meetup } from "./meetups";
import { formatDate } from "./format";

/**
 * A photo recap at /meetups/<slug> for every session that has photos. The
 * slug is the markdown file name without its date.
 */
export function recapSlug(meetup: Meetup): string {
  return meetup.slug.replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

export interface RecapMedia {
  src: string;
  alt: string;
  caption: string;
  kind: "photo" | "video";
}

export interface Recap {
  slug: string;
  /** Anchor of this session on the /meetups timeline. */
  anchor: string;
  title: string;
  date: string;
  venue?: string;
  summary: string;
  talks: { title: string; href?: string }[];
  topics: string[];
  photos: RecapMedia[];
  /** Link to the written story, when there is one. */
  writeUp?: string;
}

function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .trim();
}

function toRecap(meetup: Meetup): Recap {
  const { title, date, dayUnknown, location, talks, topics, photos } = meetup.frontmatter;
  const where = location ? ` at ${location}` : "";
  const about = topics.length ? `: ${topics.join(", ")}` : "";
  const when = dayUnknown ? "" : `, ${formatDate(date)}`;

  return {
    slug: recapSlug(meetup),
    anchor: meetup.slug,
    title,
    date,
    venue: location,
    summary: plainText(meetup.content.split(/\n\s*\n/)[0] ?? ""),
    talks,
    topics,
    photos: photos.map((p) => ({
      src: p.src,
      kind: p.kind,
      alt: `${p.alt ?? title}. ${title}, Thimphu Tech Meet${where}${about}`,
      caption: `${p.caption ?? title} · ${title}${where}${when}`,
    })),
    writeUp: talks.find((t) => t.href?.startsWith("/"))?.href,
  };
}

/** Every session with photos, newest first. */
export function getAllRecaps(): Recap[] {
  const all = getAllMeetups()
    .filter((m) => m.frontmatter.photos.length > 0)
    .map(toRecap);
  const seen = new Set<string>();
  for (const { slug } of all) {
    if (seen.has(slug)) {
      throw new Error(`Two meetups share the recap slug "${slug}". Rename one file.`);
    }
    seen.add(slug);
  }
  return all;
}

export function getRecap(slug: string): Recap | undefined {
  return getAllRecaps().find((r) => r.slug === slug);
}
