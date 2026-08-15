import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: process.env.SANITY_PROJECT_ID || "nqdfk8nf",
  dataset: process.env.SANITY_DATASET || "production",
  apiVersion: "2026-08-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});
