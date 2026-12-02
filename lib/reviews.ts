/**
 * What guests and attendees wrote after an event. Quotes are verbatim
 * excerpts from public posts. Link every one to its source.
 */
export interface Review {
  name: string;
  /** Who they are in relation to the event. */
  role: string;
  /**
   * Quote text. Markdown links `[name](https://…)` render as links.
   */
  quote: string;
  /** Slug of the hosted event (lib/events.ts) the review is about. */
  event: string;
  /**
   * When false, the event title is not appended after the role.
   * Use when `role` is already the full credit line.
   */
  showEvent?: boolean;
  href: string;
  source: "LinkedIn";
}

export const reviews: Review[] = [
  {
    name: "Pallavi Majumdar",
    role: "Communication Strategist | Professor, RTC | Director, Binary Communications | Consultant to UNICEF",
    quote:
      "My thanks to [Kelden Dorji](https://www.linkedin.com/in/keldendraduldorji/) for organising the AI roundtable (lots of questions, no straight answers!), and to Tim Mullen, Silicon Valley neuroscientist and partner at Lionheart Ventures; innovation strategist Christopher Pitcher; and Grammy-winning cultural innovator Walker Barnard for lending their unique voices to the discussion.",
    event: "ai-and-bhutans-future",
    showEvent: false,
    href: "https://www.linkedin.com/posts/pallavi-majumdar_aiethics-mindfulai-bhutan-ugcPost-7399830887007440896-DIh0/",
    source: "LinkedIn",
  },
  {
    name: "Vijaykrishna Shetty",
    role: "Official Apple's India partner + Investor",
    quote:
      "I returned with great admiration for Bhutan’s energy, vision, and its potential to emerge as a tech and AI powerhouse — rooted in mindfulness and purpose.",
    event: "ai-world-hype-vs-reality",
    href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7381338183701159937/",
    source: "LinkedIn",
  },
  {
    name: "Bishal Dhakal",
    role: "Founder · attended the fireside chat",
    quote:
      "Then I recently went to an amazing session with [Vijaykrishna Shetty](https://www.linkedin.com/in/vijaykrishnashetty/) and [Kelden Dorji](https://www.linkedin.com/in/keldendraduldorji/), which was really eye-opening and made me realize that we can’t get lost in our own little world here; there is a huge sea of opportunities out there.",
    event: "ai-world-hype-vs-reality",
    href: "https://www.linkedin.com/posts/bishal-dhakal-582729204_this-is-my-update-of-what-has-been-going-ugcPost-7382432269778620416-TZ40/",
    source: "LinkedIn",
  },
];
