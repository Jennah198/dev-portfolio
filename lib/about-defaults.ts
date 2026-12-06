/**
 * The About page in Nezira's words. The live page reads the "About page" document in
 * the Studio; this copy is what it was seeded with, and what shows if Sanity is unreachable.
 */
import { blog } from "@/lib/blog-config";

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
    {
      title: "What to expect",
      paragraphs: [
        "This isn't a conventional tech blog. Some posts start with an observation, a question, an experience or a random thought. Some connect ideas from very different places. Some are tutorials, some are opinions, some are reflections, and some are short notes about something I haven't completely figured out yet.",
        "Expect honesty, curiosity, and the occasional joke.",
      ],
    },
    {
      title: "Why it matters to me",
      paragraphs: [
        blog.principle,
        "I believe there is value in documenting the things we experience, learn, and think about, even when they seem small or insignificant at the time. Our perspectives change, our interests evolve, and sometimes we forget the questions we once spent hours trying to answer.",
        "I want to have something I can look back on years from now and see not only what I knew, but how I thought, what I believed, what I questioned, and how I grew. I also hope that something I write might resonate with someone else, introduce them to a new idea, or encourage them to explore something they hadn't considered before.",
        "I don't want this notebook to be a collection of perfectly polished conclusions. I want it to capture the process of figuring things out.",
      ],
    },
  ] satisfies AboutSection[],
  topicsTitle: "What I write about",
  contactTitle: "Say hello",
  contactText: "Replies, disagreements and recommendations are all welcome. The quickest way to reach me:",
};
