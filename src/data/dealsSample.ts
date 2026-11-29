// Replace this single array with real, approved deal information when available.
export const dealsSample = [
  { id: "sample-1", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Raising now", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
  { id: "sample-2", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Raising now", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
  { id: "sample-3", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Upcoming", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
] as const;

export type SampleDeal = (typeof dealsSample)[number];
