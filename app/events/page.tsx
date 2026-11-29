import type { Metadata } from "next";
import Link from "next/link";
import { getEventPosts } from "@/lib/posts";
import { hostedEvents } from "@/lib/events";
import { PostList } from "@/components/post-list";
import { HostedEvents } from "@/components/hosted-events";
import { Reviews } from "@/components/reviews";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Talks, fireside chats and roundtables hosted by the Thimphu Tech Meet community, with guests, topics and photos.",
  alternates: { canonical: "/events" },
};

/** Hosted-event photo stories, reviews, then any other write-ups tagged "Event". */
export default function EventsPage() {
  const featured = new Set(hostedEvents.map((e) => e.post));
  const others = getEventPosts().filter((post) => !featured.has(post.slug));

  return (
    <>
      <section>
        <div className="wrap">
          <div className="eyebrow">Events</div>
          <h1 className="page-title">Talks and roundtables</h1>
          <p className="page-intro">
            Evenings with a guest: who came, what we talked about, and the
            photos. Our regular Saturday sessions are on the{" "}
            <Link href="/meetups">Meetups</Link> page; each event below is a
            markdown file tagged <code>Event</code>.
          </p>
          {hostedEvents.length === 0 && others.length === 0 && (
            <p className="posts-empty">
              No events written up yet. <Link href="/contribute">Add the first one →</Link>
            </p>
          )}
        </div>
      </section>

      <HostedEvents withIntro={false} withInvite priority />
      <Reviews />

      {others.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head">
              <h2>More write-ups</h2>
            </div>
            <PostList posts={others} />
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <Link className="btn" href="/about">
            About the community →
          </Link>
        </div>
      </section>
    </>
  );
}
