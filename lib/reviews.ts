/**
 * What guests and attendees wrote after an event. Quotes are verbatim
 * excerpts from public posts; "…" marks a cut. Link every one to its source.
 */
export interface Review {
  name: string;
  /** Who they are in relation to the event. */
  role: string;
  quote: string;
  /** Slug of the hosted event (lib/events.ts) the review is about. */
  event: string;
  href: string;
  source: "LinkedIn";
}

export const reviews: Review[] = [
  {
    name: "Pallavi Majumdar",
    role: "Teacher · attended the roundtable",
    quote:
      "Can you teach an AI tool to meditate? … These—and many more—were the questions and debates that echoed through a room filled with tech nerds, entrepreneurs, students, and teachers like me. And I thoroughly enjoyed every moment of the conversation.",
    event: "ai-and-bhutans-future",
    href: "https://www.linkedin.com/posts/pallavi-majumdar_aiethics-mindfulai-bhutan-ugcPost-7399830887007440896-DIh0/",
    source: "LinkedIn",
  },
  {
    name: "Vijaykrishna Shetty",
    role: "Guest speaker",
    quote:
      "I also had the privilege of engaging with Bhutan’s vibrant local startup community, who are already making impressive strides in AI and innovation. … I returned with great admiration for Bhutan’s energy, vision, and its potential to emerge as a tech and AI powerhouse — rooted in mindfulness and purpose.",
    event: "ai-world-hype-vs-reality",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7381338183701159937/",
    source: "LinkedIn",
  },
  {
    name: "Bishal Dhakal",
    role: "Founder · attended the fireside chat",
    quote:
      "I recently went to an amazing session with Vijaykrishna Shetty and Kelden Dorji, which was really eye-opening and made me realize that we can’t get lost in our own little world here; there is a huge sea of opportunities out there.",
    event: "ai-world-hype-vs-reality",
    href: "https://www.linkedin.com/posts/bishal-dhakal-582729204_this-is-my-update-of-what-has-been-going-ugcPost-7382432269778620416-TZ40/",
    source: "LinkedIn",
  },
];
