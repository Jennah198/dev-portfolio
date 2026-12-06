import { defineArrayMember, defineField, defineType } from "sanity";

/** One document: the "Currently exploring" box on the blog home. */
export const exploring = defineType({
  name: "exploring",
  title: "Currently exploring",
  type: "document",
  fields: [
    defineField({
      name: "items",
      title: "Items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "item",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", description: "e.g. Reading", validation: (r) => r.required() }),
            defineField({ name: "value", title: "What", type: "text", rows: 2, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
      validation: (r) => r.max(6),
    }),
  ],
  preview: { prepare: () => ({ title: "Currently exploring" }) },
});
