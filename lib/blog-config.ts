/** Blog settings and topics. No filesystem access, so client components can import this. */

/**
 * The Sanity project the blog reads from. These are public identifiers (not secrets):
 * anyone can read published posts, only Nezira can write them in the Studio.
 */
export const sanity = {
  projectId: "qdjkynva",
  dataset: "production",
  apiVersion: "2025-02-19",
  studioUrl: "https://nezira-notebook.sanity.studio",
} as const;

export const blog = {
  name: "Notebook",
  path: "/blogs",
  tagline: "A personal archive of thoughts, experiences, knowledge, questions, and discoveries.",
  intro:
    "A little corner of the internet for my many interests and wandering thoughts. Here, I document things I'm learning, ideas I'm exploring, things I'm building, books I'm reading, questions I'm asking, and perspectives I'm developing. From software and entrepreneurship to faith, history, philosophy, society, and the occasional unexpected rabbit hole.",
  principle: "A place that gives my thoughts room to exist without forcing them into a particular niche or format.",
} as const;

export type Topic = { slug: string; name: string; blurb: string };

/** Topic slugs are used in post frontmatter and URLs; names and blurbs are Nezira's words. */
export const topics: Topic[] = [
  {
    slug: "technology",
    name: "Technology & Building",
    blurb:
      "From writing code and exploring AI to building products, experimenting with tools, solving problems, and documenting the lessons that come with making things.",
  },
  {
    slug: "business",
    name: "Business & Entrepreneurship",
    blurb:
      "Ideas, startups, marketing, products, business models, market research, and observations about how people turn problems into opportunities.",
  },
  {
    slug: "faith",
    name: "Faith & Reflection",
    blurb:
      "Islamic learning, questions about purpose, spiritual growth, discipline, and reflections on trying to live a life guided by faith and meaning.",
  },
  {
    slug: "society",
    name: "People & Society",
    blurb:
      "History, politics, economics, philosophy, culture, human behaviour, and the fascinating ways people and societies shape the world around them.",
  },
  {
    slug: "life",
    name: "Life & Personal Notes",
    blurb:
      "Personal experiences, unfinished thoughts, ambitions, lessons, unexpected encounters, struggles, and the little things that sometimes deserve more thought than we give them.",
  },
  {
    slug: "learning",
    name: "Learning & Discoveries",
    blurb:
      "Books, new skills, interesting concepts, research rabbit holes, unfamiliar subjects, and things I discover that make me say, \u201cWait, I need to learn more about this.\u201d",
  },
];

export const topicBySlug = (slug: string) => topics.find((t) => t.slug === slug);

/** "Currently exploring" defaults, shown until the "Currently exploring" document is filled in the Studio. */
export const nowExploring: { label: string; value: string }[] = [
  { label: "Reading", value: "Books, articles, and other things I'm currently spending time with." },
  { label: "Learning", value: "Skills, subjects, and concepts I'm trying to understand or get better at." },
  { label: "Building", value: "Projects, experiments, and ideas currently taking shape." },
  { label: "Thinking about", value: "Questions, observations, and ideas that have been living rent-free in my head lately." },
];

export const formatDate = (date: string, style: "long" | "short" = "long") =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });
