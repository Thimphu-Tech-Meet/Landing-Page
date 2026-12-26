import { hostedEvents, photoText } from "./events";
import { getAllMeetups } from "./meetups";
import { formatDate } from "./format";

/**
 * A photo recap at /events/<slug>: one page per hosted event, plus every
 * Saturday session whose markdown sets `recap: <slug>`.
 */
export interface RecapMedia {
  src: string;
  alt: string;
  caption: string;
  kind: "photo" | "video";
}

export interface Recap {
  slug: string;
  title: string;
  date: string;
  /** e.g. "Fireside chat" or "Saturday session". */
  format: string;
  venue?: string;
  summary: string;
  guests: { name: string; role?: string }[];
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

function loadRecaps(): Recap[] {
  const hosted: Recap[] = hostedEvents.map((e) => ({
    slug: e.slug,
    title: e.title,
    date: e.date,
    format: e.format,
    venue: e.venue,
    summary: e.summary,
    guests: e.guests,
    talks: [],
    topics: e.topics,
    photos: e.photos.map((p) => ({ src: p.src, kind: "photo", ...photoText(e, p) })),
    writeUp: e.post ? `/blog/${e.post}` : undefined,
  }));

  const sessions: Recap[] = [];
  for (const meetup of getAllMeetups()) {
    const { recap, title, date, dayUnknown, location, talks, topics, photos } =
      meetup.frontmatter;
    if (!recap || photos.length === 0) continue;

    const where = location ? ` at ${location}` : "";
    const about = topics.length ? `: ${topics.join(", ")}` : "";
    const when = dayUnknown ? "" : `, ${formatDate(date)}`;

    sessions.push({
      slug: recap,
      title,
      date,
      format: "Saturday session",
      venue: location,
      summary: plainText(meetup.content.split(/\n\s*\n/)[0] ?? ""),
      guests: [],
      talks,
      topics,
      photos: photos.map((p) => ({
        src: p.src,
        kind: p.kind,
        alt: `${p.alt ?? title}. ${title}, Thimphu Tech Meet${where}${about}`,
        caption: `${p.caption ?? title} · ${title}${where}${when}`,
      })),
      writeUp: talks.find((t) => t.href?.startsWith("/"))?.href,
    });
  }

  const all = [...hosted, ...sessions];
  const seen = new Set<string>();
  for (const { slug } of all) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) {
      throw new Error(`Recap slug "${slug}" is invalid or used twice.`);
    }
    seen.add(slug);
  }
  return all.sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllRecaps(): Recap[] {
  return loadRecaps();
}

export function getRecap(slug: string): Recap | undefined {
  return loadRecaps().find((r) => r.slug === slug);
}
