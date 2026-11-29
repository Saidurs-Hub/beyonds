// Replace this single array with approved real deals when available.
export const navaDealsSample = [
  { id: "sample-1", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Raising now", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
  { id: "sample-2", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Raising now", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
  { id: "sample-3", company: "Company name", sector: "Sector to be confirmed", raising: "USD [amount]", instrument: "Debt / Revenue share", status: "Upcoming", synopsis: ["Company synopsis to be added.", "Business model and funding purpose to be confirmed."] },
] as const;
export type NavaSampleDeal = (typeof navaDealsSample)[number];
