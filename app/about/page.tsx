import type { Metadata } from "next";
import Link from "next/link";
import { getEventPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { site, weekly } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "What Thimphu Tech Meet is: a grassroots Saturday community in Thimphu for developers, researchers and curious builders, with an open, attributed knowledge base.",
  alternates: { canonical: "/about" },
};

/** Who we are, what we talk about, how to join, and the events we have hosted. */
export default function AboutPage() {
  const events = getEventPosts();

  return (
    <section>
      <div className="wrap">
        <div className="eyebrow">About</div>
        <h1 className="page-title">A room for people who build things</h1>
        <p className="page-intro">
          Thimphu Tech Meet is a grassroots community in Bhutan—not a company,
          formal research institute, or established lab. Developers, researchers,
          and curious builders meet most Saturdays to share projects, explore
          ideas, and learn together. The first session was in December 2025.
        </p>

        <div className="section-head">
          <h2>How this community works</h2>
        </div>
        <div className="steps">
          <div className="step">
            <h3>Saturday format</h3>
            <p>
              {weekly.day}, {weekly.time}, at the {weekly.place}. No sign-up,
              just walk in. Some Saturdays there is a short talk; most weeks it
              is a conversation around one laptop. From outside Thimphu, a talk
              can be 10–20 minutes over video.
            </p>
            <p>
              TODO: the site does not say how those two hours are ordered, or
              whether the room stays open after the listed end time.
            </p>
          </div>
          <div className="step">
            <h3>How to contribute</h3>
            <p>
              An article, a meetup note, or an event write-up is one markdown
              file on a <code>feature/</code> branch, opened as a pull request.
              An organiser reviews it, then it goes live. To offer a Saturday
              talk, <a href={`mailto:${site.email}`}>email a title</a>, or send
              the topic, a preferred Saturday, and whether it is remote or in
              person. The steps are on the <Link href="/contribute">contribute page</Link>.
            </p>
            <p>
              TODO: the site does not say whether a talk is written up
              afterwards, or who files the meetup note.
            </p>
          </div>
          <div className="step">
            <h3>How to host an event</h3>
            <p>
              Hosted evenings are separate from the Saturday meetup: a guest,
              a topic, and a write-up on the <Link href="/events">Events</Link> page.
              Anyone can propose and host one on{" "}
              <a href={site.luma} target="_blank" rel="noopener noreferrer">
                Luma
              </a>
              . There is no committee and no form on this site. The Events page
              also has an email for suggesting a guest.
            </p>
            <p>
              TODO: the site does not say what a host takes on — venue, guests,
              or the write-up — after the Luma page.
            </p>
          </div>
        </div>

        <div className="steps">
          <div className="step">
            <h3>What we talk about</h3>
            <p>
              Software engineering, tools, AI, artificial life, autonomous
              agents, and whatever someone brings that week. Some Saturdays
              there is a short talk; most weeks it is a conversation around one
              laptop.
            </p>
          </div>
          <div className="step">
            <h3>An open, attributed knowledge base</h3>
            <p>
              Members publish ideas as markdown posts on this site with their
              name attached, so anyone who builds on an idea can cite the person
              it came from. Every post is reviewed in the open. See{" "}
              <Link href="/blog/welcome-to-the-community-blog">
                how the community blog works
              </Link>
              .
            </p>
          </div>
          <div className="step">
            <h3>How to join</h3>
            <p>
              Come to the {weekly.place}, {weekly.day.toLowerCase()},{" "}
              {weekly.time}. No sign-up, just walk in. If you want to give a
              talk, <a href={`mailto:${site.email}`}>email us</a> a title.
            </p>
            <pre>{`${weekly.day} · ${weekly.time}\n${weekly.place}`}</pre>
          </div>
        </div>

        <div className="split">
          <div className="note">
            <h3>How to contribute</h3>
            <p>
              Add one markdown file to the <code>content</code> folder on a{" "}
              <code>feature/</code> branch and open a pull request. Ideas,
              meetup notes and event write-ups all work this way. See the{" "}
              <Link href="/contribute">contribute page</Link> or the{" "}
              <a href={site.contributing} target="_blank" rel="noopener noreferrer">
                full guidelines
              </a>
              .
            </p>
          </div>
          <div className="note plain" id="events">
            <h3>Events we have hosted</h3>
            {events.length === 0 ? (
              <p>No event write-ups yet.</p>
            ) : (
              <ul className="about-events">
                {events.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>{post.frontmatter.title}</Link>
                    <span className="mono plain">{formatDate(post.frontmatter.date)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p style={{ marginTop: 12 }}>
              <Link href="/events">All events →</Link>
            </p>
          </div>
        </div>

        <div className="actions-row">
          <a className="btn primary" href={weekly.map} target="_blank" rel="noopener noreferrer">
            Open the venue in Google Maps
          </a>
          <Link className="btn" href="/meetups">
            See past meetups
          </Link>
        </div>
      </div>
    </section>
  );
}
