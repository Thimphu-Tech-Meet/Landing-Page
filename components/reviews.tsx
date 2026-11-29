import { reviews } from "@/lib/reviews";
import { hostedEvents } from "@/lib/events";

/** Quotes from people who were in the room, each linked to their original post. */
export function Reviews() {
  if (reviews.length === 0) return null;
  const eventTitle = (slug: string) =>
    hostedEvents.find((e) => e.slug === slug)?.title;

  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">In their words</div>
            <h2>What people said after</h2>
          </div>
        </div>
        <ul className="reviews-grid">
          {reviews.map((r) => {
            const about = eventTitle(r.event);
            return (
              <li key={r.href}>
                <figure className="review">
                  <blockquote>
                    <p>{r.quote}</p>
                  </blockquote>
                  <figcaption>
                    <span className="review-avatar" aria-hidden="true">
                      {initials(r.name)}
                    </span>
                    <span className="review-who">
                      <b>{r.name}</b>
                      <span>{r.role}</span>
                      {about && <span className="mono plain">on “{about}”</span>}
                    </span>
                  </figcaption>
                  <a
                    className="review-source"
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on {r.source} ↗
                  </a>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
