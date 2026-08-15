import { sanityClient } from "./sanity";

export type MemberBrain = {
  _id?: string;
  _type: "memberBrain";
  email: string;
  businessName?: string;
  brainText: string;
  updatedAt?: string;
};

export async function getMemberBrain(email: string): Promise<MemberBrain | null> {
  const doc = await sanityClient.fetch<MemberBrain | null>(
    `*[_type == "memberBrain" && email == $email][0]`,
    { email }
  );
  return doc ?? null;
}

export async function saveMemberBrain(email: string, brainText: string, businessName?: string) {
  const existing = await getMemberBrain(email);
  const doc = {
    _type: "memberBrain" as const,
    email,
    businessName,
    brainText,
    updatedAt: new Date().toISOString(),
  };
  if (existing?._id) {
    return sanityClient.patch(existing._id).set(doc).commit();
  }
  return sanityClient.create(doc);
}

export type WeeklyReviewEntry = {
  _type: "weeklyReview";
  email: string;
  weekOf: string;
  whatHappened: string;
  whatDecided: string;
  whatSurprised: string;
  whatNextWeekDependsOn: string;
  contentIdea?: string;
  channel?: string;
  createdAt: string;
};

export async function saveWeeklyReview(entry: Omit<WeeklyReviewEntry, "_type" | "createdAt">) {
  return sanityClient.create({
    _type: "weeklyReview",
    ...entry,
    createdAt: new Date().toISOString(),
  });
}
