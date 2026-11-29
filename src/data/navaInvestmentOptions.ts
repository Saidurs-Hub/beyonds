const individualLimits = { minimumTicket: 25000, maximumTicket: 50000, maximumSeats: 1 };
const institutionLimits = { minimumTicket: null, maximumTicket: null, maximumSeats: 3 };
export const navaInvestmentOptions = [
  { title: "Individual", description: `USD ${individualLimits.minimumTicket.toLocaleString("en-US")} to ${individualLimits.maximumTicket.toLocaleString("en-US")} per deal. ${individualLimits.maximumSeats} seat per deal.`, action: "Join a syndicate", formType: "syndicate", investorType: "Individual", ...individualLimits },
  { title: "Institution", description: `Ticket size to be confirmed. Maximum ${institutionLimits.maximumSeats} seats per deal.`, action: "Join a syndicate", formType: "syndicate", investorType: "Institution", ...institutionLimits },
  { title: "Invest in the fund", description: "Full access to the BSV portfolio.", action: "Invest in the fund", formType: "fund", investorType: "Individual", minimumTicket: null, maximumTicket: null, maximumSeats: null },
] as const;
