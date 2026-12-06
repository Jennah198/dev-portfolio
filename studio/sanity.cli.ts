import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? "qdjkynva", dataset: "production" },
  studioHost: "nezira-notebook",
  deployment: { appId: "pe9flx0hwytgpwzi616ettu3" },
});
