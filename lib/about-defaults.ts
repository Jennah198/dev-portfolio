/**
 * The blog front page's introduction in Nezira's words. The live page reads the
 * "Blog intro & about" document in the Studio; this copy is what it was seeded with,
 * and what shows if Sanity is unreachable.
 */
export type AboutSection = { title: string; paragraphs: string[] };

export const aboutDefaults = {
  heading: "A notebook that grows with me.",
  highlight: "grows",
  subtitle:
    "A living collection of thoughts, questions, experiences, ideas, and discoveries. A place to document what I'm learning, what I'm building, what I'm questioning, and how my perspective changes along the way.",
  sections: [
    {
      title: "Who I am",
      paragraphs: [
        "I'm Nezira, a Software Engineering student, product builder, and an endlessly curious person based in Addis Ababa, Ethiopia.",
        "I enjoy building things, exploring ideas, asking questions, and occasionally going down research rabbit holes I never planned to enter. My interests stretch across technology, entrepreneurship, business, history, philosophy, human behaviour, and faith. I find it fascinating how seemingly unrelated things connect and how much there is to understand about the world.",
        "I'm someone who likes doing hard things, figuring things out along the way, and learning through experience. I have more ideas than I can probably keep up with, more interests than I can fit into a single introduction, and a genuine appreciation for people who think deeply and see the world differently.",
        "I'm still figuring out many things, and I think that's part of the fun.",
        "This notebook is one way of keeping track of that journey.",
      ],
    },
    {
      title: "Why I started writing",
      paragraphs: [
        "I've always had more interests, questions, and ideas than I know what to do with. I find myself exploring different subjects, going down unexpected research rabbit holes, learning new things, and making connections between ideas that seem completely unrelated. But a lot of those thoughts and discoveries eventually get lost in the busyness of everyday life.",
        "I wanted a place to keep them. Somewhere I could document what I'm learning, preserve experiences, develop my thoughts, and occasionally look back at how much I've changed. This notebook is my little attempt to make those moments last a little longer.",
      ],
    },
  ] satisfies AboutSection[],
  topicsTitle: "What I write about",
  contactTitle: "Say hello",
  contactText: "Replies, disagreements and recommendations are all welcome. The quickest way to reach me:",
};
