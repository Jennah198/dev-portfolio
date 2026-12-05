/** Blog settings and topics. No filesystem access, so client components can import this. */

export const blog = {
  name: "Notebook",
  path: "/blogs",
  tagline: "A personal archive of thoughts, experiences, knowledge, questions, and discoveries.",
  intro:
    "Things I'm learning, building, reading and wondering about: software, business, faith, history, society, and whatever else catches my attention along the way.",
  principle: "A place that gives my thoughts room to exist without forcing them into a particular niche or format.",
} as const;

export type Topic = { slug: string; name: string; blurb: string };

export const topics: Topic[] = [
  {
    slug: "technology",
    name: "Technology & Building",
    blurb: "Software engineering, programming, AI, developer tools, experiments, and lessons from building products.",
  },
  {
    slug: "business",
    name: "Business & Entrepreneurship",
    blurb: "Startups, marketing, business models, product development, and observations from the market.",
  },
  {
    slug: "faith",
    name: "Faith & Reflection",
    blurb: "Islamic learning, purpose, discipline, spirituality, and questions about life.",
  },
  {
    slug: "society",
    name: "People & Society",
    blurb: "History, politics, economics, philosophy, culture, and how people behave.",
  },
  {
    slug: "life",
    name: "Life & Personal Notes",
    blurb: "Experiences, ambitions, struggles, lessons, and everyday reflections.",
  },
  {
    slug: "learning",
    name: "Learning & Discoveries",
    blurb: "Books, research, new skills, experiments, and fascinating things found along the way.",
  },
];

export const topicBySlug = (slug: string) => topics.find((t) => t.slug === slug);

/**
 * "Currently exploring" on the blog home. Each item is shown as written;
 * `TODO(nezira): …` items appear only in development (see components/TodoNote.tsx).
 */
export const nowExploring: { label: string; value: string }[] = [
  { label: "Reading", value: "TODO(nezira): the book you're reading right now" },
  { label: "Learning", value: "TODO(nezira): a skill or subject you're currently learning" },
  { label: "Building", value: "TODO(nezira): a project or experiment you're working on" },
  { label: "Thinking about", value: "TODO(nezira): a question that's been on your mind" },
];

export const formatDate = (date: string, style: "long" | "short" = "long") =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });
