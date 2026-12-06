import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { codeInput } from "@sanity/code-input";
import { schemaTypes } from "./schemas";

const SINGLETONS = ["exploring", "about"];
const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "qdjkynva";

export default defineConfig({
  name: "notebook",
  title: "Nezira's Notebook",
  projectId,
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Notebook")
          .items([
            S.documentTypeListItem("post").title("Posts"),
            S.divider(),
            S.listItem().title("Blog intro & about").id("about").child(S.document().schemaType("about").documentId("about")),
            S.listItem()
              .title("Currently exploring")
              .id("exploring")
              .child(S.document().schemaType("exploring").documentId("exploring")),
          ]),
    }),
    codeInput(),
  ],
  schema: {
    types: schemaTypes,
    // Single documents, so they can't be created twice from the + menu.
    templates: (templates) => templates.filter((t) => !SINGLETONS.includes(t.schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? actions.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? "")) : actions,
  },
});
