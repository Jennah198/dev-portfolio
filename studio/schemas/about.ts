import { defineArrayMember, defineField, defineType } from "sanity";
import { topicOptions } from "./topics";

/** One document: the introduction on the blog's front page, topic descriptions and the Say hello box. */
export const about = defineType({
  name: "about",
  title: "Blog intro & about",
  type: "document",
  groups: [
    { name: "page", title: "Introduction", default: true },
    { name: "topics", title: "Topics" },
    { name: "contact", title: "Say hello" },
  ],
  fields: [
    defineField({
      name: "heading",
      title: "Page heading",
      type: "string",
      group: "page",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "highlight",
      title: "Highlighted word",
      type: "string",
      group: "page",
      description: "A word from the heading to show in italic colour (e.g. grows). Leave empty for none.",
    }),
    defineField({ name: "subtitle", title: "Line under the heading", type: "text", rows: 3, group: "page" }),
    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      group: "page",
      description: "Shown on the blog's front page, above Currently exploring and the archive. Drag to reorder.",
      of: [
        defineArrayMember({
          type: "object",
          name: "section",
          fields: [
            defineField({ name: "title", title: "Section title", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "body",
              title: "Text",
              type: "array",
              of: [
                defineArrayMember({
                  type: "block",
                  styles: [{ title: "Paragraph", value: "normal" }],
                  lists: [{ title: "Bullets", value: "bullet" }],
                  marks: {
                    decorators: [
                      { title: "Bold", value: "strong" },
                      { title: "Italic", value: "em" },
                    ],
                    annotations: [
                      {
                        name: "link",
                        type: "object",
                        title: "Link",
                        fields: [{ name: "href", type: "string", title: "Address (https://… or /blogs/…)" }],
                      },
                    ],
                  },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),

    defineField({
      name: "topicsTitle",
      title: "Topics page heading",
      type: "string",
      group: "topics",
      initialValue: "What I write about",
    }),
    defineField({
      name: "topics",
      title: "Topic descriptions",
      type: "array",
      group: "topics",
      description: "One per topic, shown on the Topics page and each topic's own page.",
      validation: (r) => r.unique(),
      of: [
        defineArrayMember({
          type: "object",
          name: "topic",
          fields: [
            defineField({
              name: "slug",
              title: "Topic",
              type: "string",
              options: { list: topicOptions },
              validation: (r) => r.required(),
            }),
            defineField({ name: "blurb", title: "Description", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: {
            select: { slug: "slug", blurb: "blurb" },
            prepare: ({ slug, blurb }) => ({ title: topicOptions.find((t) => t.value === slug)?.title ?? slug, subtitle: blurb }),
          },
        }),
      ],
    }),

    defineField({ name: "contactTitle", title: "Box title", type: "string", group: "contact", initialValue: "Say hello" }),
    defineField({ name: "contactText", title: "Box text", type: "text", rows: 2, group: "contact" }),
    defineField({
      name: "links",
      title: "Buttons",
      type: "array",
      group: "contact",
      of: [
        defineArrayMember({
          type: "object",
          name: "contactLink",
          fields: [
            defineField({ name: "label", title: "Button text", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "url",
              title: "Link",
              type: "string",
              description: "A web address (https://…), an email address, or a phone number starting with +.",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Email", value: "email" },
                  { title: "GitHub", value: "github" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "X", value: "x" },
                  { title: "Telegram", value: "telegram" },
                  { title: "Phone", value: "phone" },
                  { title: "Website", value: "web" },
                ],
              },
              initialValue: "web",
            }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Blog intro & about" }) },
});
