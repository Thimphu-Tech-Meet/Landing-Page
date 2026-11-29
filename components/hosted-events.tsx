import Link from "next/link";
import { hostedEvents, type HostedEvent } from "@/lib/events";
import { dateParts } from "@/lib/format";
import { site } from "@/lib/site";
import { EventGallery } from "@/components/event-gallery";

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
  /** Eager-load the first cover photo when the section is above the fold. */
  priority?: boolean;
}

/** Photo stories of evenings we hosted, each ending in a nudge to come to the next. */
export function HostedEvents({ withIntro = true, priority = false }: HostedEventsProps) {
  if (hostedEvents.length === 0) return null;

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
              <p>
                A few times a year we bring a guest to Thimphu and fill a room
                with founders, students and the curious. Here&apos;s what those
                nights looked like.
              </p>
            </div>
            <Link href="/events">All events →</Link>
          </div>
        )}

        <ol className="hosted-list">
          {hostedEvents.map((event, i) => (
            <li key={event.slug}>
              <EventStory event={event} flip={i % 2 === 1} priority={priority && i === 0} />
            </li>
          ))}
        </ol>

        <aside className="hosted-invite">
          <div>
            <h3>Want a seat at the next one?</h3>
            <p>
              Seats are small on purpose, so everyone gets time with the guest.
              Drop us a line and we&apos;ll tell you first. Know someone the
              room should meet? Suggest them.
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
      </div>
    </section>
  );
}

function EventStory({
  event,
  flip,
  priority,
}: {
  event: HostedEvent;
  flip: boolean;
  priority: boolean;
}) {
  const { day, monthShort, year } = dateParts(event.date);

  return (
    <article className={`hosted-event${flip ? " is-flipped" : ""}`}>
      <EventGallery title={event.title} photos={event.photos} priority={priority} />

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

        <div className="hosted-foot">
          {event.turnout && <span className="mono plain">{event.turnout}</span>}
          {event.post && (
            <Link className="hosted-link" href={`/blog/${event.post}`}>
              Read the story →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
