import Link from "next/link";
import { hostedEvents, type HostedEvent } from "@/lib/events";
import { dateParts } from "@/lib/format";
import { photoText } from "@/lib/events";
import { site } from "@/lib/site";
import { EventGallery } from "@/components/event-gallery";
import { EventTabs } from "@/components/event-tabs";

const INVITE_MAILTO = `mailto:${site.email}?subject=${encodeURIComponent(
  "Invite me to the next event"
)}`;
const SUGGEST_MAILTO = `mailto:${site.email}?subject=${encodeURIComponent(
  "Guest suggestion"
)}&body=${encodeURIComponent(
  ["Who:", "Why they'd be great for the room:", "How we can reach them:"].join("\n")
)}`;

interface HostedEventsProps {
  /** Show the section intro and "all events" link (homepage only). */
  withIntro?: boolean;
  /** Close with the "get an invite / suggest a guest" panel. */
  withInvite?: boolean;
  /** Eager-load the first cover photo when the section is above the fold. */
  priority?: boolean;
}

/** Photo stories of evenings we hosted, one at a time. */
export function HostedEvents({
  withIntro = true,
  withInvite = false,
  priority = false,
}: HostedEventsProps) {
  if (hostedEvents.length === 0) return null;

  const labels = hostedEvents.map((e) => {
    const { monthShort, year } = dateParts(e.date);
    return { when: `${monthShort} ${year}`, title: e.title };
  });

  return (
    <section id="events" className="hosted">
      <div className="wrap">
        {withIntro && (
          <div className="hosted-intro">
            <div>
              <div className="eyebrow">Evenings we&apos;ve hosted</div>
              <h2>
                Big questions, <em>one warm room</em>
              </h2>
            </div>
            <Link href="/events">All events →</Link>
          </div>
        )}

        <EventTabs labels={labels}>
          {hostedEvents.map((event, i) => (
            <EventStory key={event.slug} event={event} priority={priority && i === 0} />
          ))}
        </EventTabs>

        {withInvite && (
          <aside className="hosted-invite">
            <div>
              <h3>Want a seat at the next one?</h3>
              <p>
                Seats are small on purpose, so everyone gets time with the guest.
                Drop us a line and we&apos;ll tell you first.
              </p>
            </div>
            <div className="hosted-invite-actions">
              <a className="btn primary" href={INVITE_MAILTO}>
                Get an invite
              </a>
              <a className="btn" href={SUGGEST_MAILTO}>
                Suggest a guest
              </a>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

function EventStory({ event, priority }: { event: HostedEvent; priority: boolean }) {
  const { day, monthShort, year } = dateParts(event.date);

  return (
    <article className="hosted-event">
      <EventGallery
        title={event.title}
        slug={event.slug} photos={event.photos.map((p) => ({ ...p, alt: photoText(event, p).alt }))}
        priority={priority} />

      <div className="hosted-copy">
        <div className="hosted-meta">
          <time className="hosted-date" dateTime={event.date}>
            <b>{String(day).padStart(2, "0")}</b>
            <span>
              {monthShort} {year}
            </span>
          </time>
          <div>
            <span className="tag">{event.format}</span>
            <div className="mono plain">{event.venue}</div>
          </div>
        </div>

        <h3>
          {event.post ? (
            <Link href={`/blog/${event.post}`}>{event.title}</Link>
          ) : (
            event.title
          )}
        </h3>
        <p className="hosted-summary">{event.summary}</p>

        <div className="hosted-guests">
          <div className="mono">{event.guests.length > 1 ? "Guests" : "Guest"}</div>
          <ul>
            {event.guests.map((g) => (
              <li key={g.name}>
                <b>{g.name}</b>
                <span>{g.role}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link className="hosted-link" href={`/events/${event.slug}`}>
          All photos: post yours →
        </Link>

        {event.post && (
          <Link className="hosted-link" href={`/blog/${event.post}`}>
            Read the story →
          </Link>
        )}
      </div>
    </article>
  );
}
