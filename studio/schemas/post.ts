import { defineArrayMember, defineField, defineType } from "sanity";
import { topicOptions } from "./topics";

const RESERVED = ["archive", "about", "topics", "subscribe", "rss.xml"];

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  groups: [
    { name: "write", title: "Write", default: true },
    { name: "details", title: "Details" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "write",
      validation: (r) => r.required().max(120),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      description: "Optional. A line shown under the title.",
      type: "string",
      group: "write",
    }),
    defineField({
      name: "body",
      title: "Text",
      type: "array",
      group: "write",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Section heading", value: "h2" },
            { title: "Small heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Code", value: "code" },
              { title: "Strikethrough", value: "strike-through" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Address",
                    type: "url",
                    validation: (r) => r.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }),
                  }),
                ],
              }),
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          title: "Image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Describe the image",
              description: "For people using screen readers and for search engines.",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Callout",
          type: "object",
          fields: [
            defineField({
              name: "kind",
              title: "Kind",
              type: "string",
              initialValue: "note",
              options: {
                list: [
                  { title: "Note", value: "note" },
                  { title: "Tip", value: "tip" },
                  { title: "Still thinking about this", value: "unfinished" },
                ],
                layout: "radio",
              },
            }),
            defineField({ name: "title", title: "Label (optional)", type: "string" }),
            defineField({ name: "text", title: "Text", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: {
            select: { title: "text", subtitle: "kind" },
            prepare: ({ title, subtitle }) => ({ title, subtitle: `Callout · ${subtitle ?? "note"}` }),
          },
        }),
        defineArrayMember({ type: "code", title: "Code", options: { withFilename: true } }),
      ],
      validation: (r) => r.required(),
    }),

    defineField({
      name: "slug",
      title: "Web address",
      description: "The end of the link: nezira.work/blogs/… Press Generate to make it from the title.",
      type: "slug",
      group: "details",
      options: { source: "title", maxLength: 80 },
      validation: (r) =>
        r.required().custom((slug) =>
          slug?.current && RESERVED.includes(slug.current) ? "That address is used by the site. Pick another." : true
        ),
    }),
    defineField({
      name: "description",
      title: "Short description",
      description: "One or two sentences shown in lists, search results and link previews.",
      type: "text",
      rows: 2,
      group: "details",
      validation: (r) => r.required().max(220),
    }),
    defineField({
      name: "date",
      title: "Publish date",
      description: "Posts dated in the future stay hidden until that day.",
      type: "date",
      group: "details",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "updated",
      title: "Last updated (optional)",
      type: "date",
      group: "details",
    }),
    defineField({
      name: "topics",
      title: "Topics",
      type: "array",
      group: "details",
      of: [{ type: "string" }],
      options: { list: topicOptions },
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      description: "Free words, e.g. ramadan, startups, books. Press Enter after each.",
      type: "array",
      group: "details",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "format",
      title: "Kind of piece",
      type: "string",
      group: "details",
      options: { list: ["Essay", "Note", "Tutorial", "Reflection", "Review", "Guide", "Introduction"] },
    }),
    defineField({
      name: "cover",
      title: "Cover image (optional)",
      type: "image",
      group: "details",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the image", type: "string", validation: (r) => r.required() })],
    }),
    defineField({
      name: "featured",
      title: "Feature on the blog home",
      description: "The newest featured post appears at the top.",
      type: "boolean",
      group: "details",
      initialValue: false,
    }),
    defineField({
      name: "pinned",
      title: "List under “Start here”",
      type: "boolean",
      group: "details",
      initialValue: false,
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", date: "date", media: "cover" },
    prepare: ({ title, date, media }) => ({ title, subtitle: date, media }),
  },
});
