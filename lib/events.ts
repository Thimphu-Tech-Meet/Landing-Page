import { formatDate } from "./format";

/**
 * Evenings the community has hosted with a guest, shown as photo stories on
 * the homepage and the Events page. The full write-up for each lives in
 * content/ as a post tagged "Event"; `post` is that file's slug.
 */
export interface EventPhoto {
  src: string;
  alt: string;
  /** True when the file is taller than wide. */
  portrait?: boolean;
}

export interface EventGuest {
  name: string;
  role: string;
}

export interface HostedEvent {
  slug: string;
  title: string;
  /** Short format label, e.g. "Fireside chat". */
  format: string;
  /** ISO date, used for ordering and the date badge. */
  date: string;
  venue: string;
  summary: string;
  guests: EventGuest[];
  topics: string[];
  /** Headcount line, e.g. "33 registered". */
  turnout?: string;
  /** First photo is the cover; the next three show in the mosaic. */
  photos: EventPhoto[];
  /** Slug of the matching post in content/. */
  post?: string;
  luma?: string;
}

/** Alt text and caption naming the event, venue, guests and topics. */
export function photoText(event: HostedEvent, photo: EventPhoto) {
  const guests = event.guests.map((g) => g.name).join(", ");
  return {
    alt: `${photo.alt}. ${event.title}, a ${event.format.toLowerCase()} at ${event.venue} with guests ${guests}, on ${event.topics.join(", ")}`,
    caption: `${event.title} at ${event.venue}, ${formatDate(event.date)}. Guests: ${guests}. Topics: ${event.topics.join(", ")}.`,
  };
}

const AI_ETHICS = "/Events/AI-Ethics-talk";
const INVESTOR = "/Events/What-does-it-take-to-get-investor-talk";

export const hostedEvents: HostedEvent[] = [
  {
    slug: "ai-and-bhutans-future",
    title: "AI and Bhutan's future",
    format: "Roundtable",
    date: "2025-11-25",
    venue: "Giku-na, Thimphu",
    summary:
      "Can you teach an AI to meditate? Technologists, teachers, artists and students split into small tables to argue about responsible AI, culture and what Bhutan can offer the world.",
    guests: [
      {
        name: "Dr. Tim Mullen",
        role: "Neuroscientist · Lionheart Ventures, which backs startups such as Anthropic and Calm",
      },
      { name: "Christopher Pitcher", role: "Innovation strategist" },
      { name: "Walker Barnard", role: "Grammy-winning cultural innovator" },
    ],
    topics: ["responsible AI", "culture and spirituality", "the arts", "health and neurotech"],
    turnout: "43 registered",
    photos: [
      { src: `${AI_ETHICS}-9.jpg`, alt: "Group photo of around thirty attendees on a patterned rug in front of a stone wall" },
      { src: `${AI_ETHICS}-5.jpg`, alt: "A small group in conversation, one attendee taking notes in a notebook" },
      { src: `${AI_ETHICS}-6.jpg`, alt: "Attendees around a wooden table with snacks and dried flowers, deep in discussion" },
      { src: `${AI_ETHICS}-2.jpg`, alt: "Wide view of the room seated in a circle for the opening roundtable" },
      { src: `${AI_ETHICS}-7.jpg`, alt: "Four attendees leaning in over a table to look at a phone" },
      { src: `${AI_ETHICS}-3.jpg`, alt: "The room on its feet, mingling after the roundtable" },
      { src: `${AI_ETHICS}-4.jpg`, alt: "A young attendee making a point while another listens", portrait: true },
      { src: `${AI_ETHICS}-8.jpg`, alt: "An attendee standing to ask a question from the audience", portrait: true },
      { src: `${AI_ETHICS}-1.jpg`, alt: "Panorama of the full stone room listening to the guests" },
    ],
    post: "ai-and-bhutans-future",
    luma: "https://luma.com/mrle1v6m",
  },
  {
    slug: "ai-world-hype-vs-reality",
    title: "What does it take to get funded?",
    format: "Fireside chat",
    date: "2025-10-02",
    venue: "Giku-na, Thimphu",
    summary:
      "Opened a gateway for Bhutan's tech community to Bangalore's startup ecosystem, covering deep-tech opportunities and funding.",
    guests: [
      { name: "Vijaykrishna Shetty", role: "Official Apple's partner for India · Investor" },
    ],
    topics: ["AI funding", "deep-tech startups", "engineer to investor"],
    turnout: "Sold out · 33 registered",
    photos: [
      { src: `${INVESTOR}-2.jpg`, alt: "Group photo of around thirty attendees with Vijaykrishna Shetty in the centre" },
      { src: `${INVESTOR}-1.jpg`, alt: "The audience listening as the guest speaks from a chair across the stone room" },
    ],
    post: "ai-world-hype-vs-reality",
    luma: "https://luma.com/xsdgllcl",
  },
];
