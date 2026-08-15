// Deployed 15 August 2026 via the Sanity MCP deploy_schema tool to the
// previously-empty "HIC Membership" project (nqdfk8nf / production).
// Kept here as the source of record — if a local Sanity Studio gets set up
// for this project later, deploy from Studio instead and retire the MCP-
// managed copy (see deploy_schema's own guidance on not mixing the two).

export const memberBrain = {
  name: "memberBrain",
  type: "document",
  title: "Member Brain",
  fields: [
    { name: "email", type: "string", title: "Member email" },
    { name: "businessName", type: "string", title: "Business name" },
    { name: "brainText", type: "text", title: "Brain text" },
    { name: "updatedAt", type: "datetime", title: "Updated at" },
  ],
};

export const weeklyReview = {
  name: "weeklyReview",
  type: "document",
  title: "Weekly Review",
  fields: [
    { name: "email", type: "string", title: "Member email" },
    { name: "weekOf", type: "date", title: "Week of" },
    { name: "whatHappened", type: "text", title: "What happened this week" },
    { name: "whatDecided", type: "text", title: "What did you decide, and why" },
    { name: "whatSurprised", type: "text", title: "What surprised you" },
    { name: "whatNextWeekDependsOn", type: "text", title: "What does next week depend on" },
    { name: "contentIdea", type: "text", title: "Generated content idea" },
    { name: "channel", type: "string", title: "Draft channel" },
    { name: "createdAt", type: "datetime", title: "Created at" },
  ],
};
