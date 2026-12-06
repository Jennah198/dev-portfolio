/**
 * The blog front page's introduction in Nezira's words. The live page reads the
 * "Blog intro & about" document in the Studio; this copy is what it was seeded with,
 * and what shows if Sanity is unreachable.
 */
export type AboutSection = { title: string; paragraphs: string[] };

export const aboutDefaults = {
  heading: "Somewhere between who I am and who I'm becoming.",
  highlight: "becoming",
  subtitle:
    "A living collection of thoughts, questions, experiences, ideas, and discoveries. A place to document what I'm learning, what I'm building, what I'm questioning, and how my perspective changes along the way.",
  sections: [
    {
      title: "Who I am",
      paragraphs: [
        "I'm Nezira, a Software Engineering student, product builder, and an endlessly curious person based in Addis Ababa, Ethiopia.",
        "I enjoy building things, asking questions, and going down research rabbit holes across technology, business, history, philosophy, human behaviour, and faith. I'm still figuring out many things, and I think that's part of the fun.",
      ],
    },
    {
      title: "Why I started writing",
      paragraphs: [
        "I've always had more interests, questions, and ideas than I know what to do with, and a lot of them get lost in the busyness of everyday life. This notebook is my little attempt to keep them: to document what I'm learning, develop my thoughts, and look back at how much I've changed.",
      ],
    },
  ] satisfies AboutSection[],
  topicsTitle: "What I write about",
  contactTitle: "Say hello",
  contactText: "Replies, disagreements and recommendations are all welcome. The quickest way to reach me:",
};
