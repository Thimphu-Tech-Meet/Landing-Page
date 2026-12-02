/**
 * Homepage people strip. Only names and facts already documented on this
 * site (posts, meetup notes, CONTRIBUTORS.md). No invented titles.
 */
export interface Person {
  name: string;
  /** Short factual line backed by existing content. */
  blurb: string;
  /**
   * Article or project on this site when one exists; otherwise a profile.
   * Paths starting with "/" stay in the site.
   */
  href: string;
  /** GitHub avatar image URL when the profile is on GitHub. */
  avatar?: string;
}

export const people: Person[] = [
  {
    name: "Kelden Dradul Dorji",
    blurb:
      "Founder and organiser of Thimphu Tech Meet. Runs the Saturday meetups, maintains this site, and led the artificial life session.",
    href: "/blog/artificial-life-topics-to-explore",
    avatar: "https://avatars.githubusercontent.com/u/17824272?v=4",
  },
  {
    name: "Tashi Norbu",
    blurb: "Presented persistent memory infrastructure for AI agents.",
    href: "/blog/persistent-memory-infrastructure-for-ai-agents",
    avatar: "https://avatars.githubusercontent.com/u/116861179?v=4",
  },
  {
    name: "Nahar Emet",
    blurb: "Wrote about Steward, a coordination system for AI agents.",
    href: "/blog/how-a-bad-git-reset-built-an-agent-coordination-system",
    avatar: "https://avatars.githubusercontent.com/u/67267366?v=4",
  },
  {
    name: "Ayush Pandey",
    blurb: "Wrote about quiet production bugs and building with AI in Thimphu.",
    href: "/blog/the-day-september-30-disappeared",
    avatar: "https://avatars.githubusercontent.com/u/184400006?v=4",
  },
  {
    name: "Avinash Biswa",
    blurb: "Wrote about AI video experiments and a product Q&A agent.",
    href: "/blog/the-script-was-cinematic",
    avatar: "https://avatars.githubusercontent.com/u/322254020?v=4",
  },
  {
    name: "Pb-Tech23",
    blurb: "TODO",
    href: "https://github.com/Pb-Tech23",
    avatar: "https://avatars.githubusercontent.com/u/334943568?v=4",
  },
];
