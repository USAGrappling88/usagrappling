import { disciplineList } from "./disciplines";

export const MEMBERSHIP_URL = "https://usag.uventex.com/memberships";
export const FAQ_URL = "https://www.usa-grappling.com/faq";
export const KNOWLEDGE_BASE_PATH = "/knowledge-base/usag-faq.md";
export const CONTACT_EMAIL = "info@usagrappling.com";
export const SUPPORT_EMAIL = "support@uventex.com";
export const CONTACT_PHONE = "512-886-3151";

export const membershipPrices = {
  youthAthlete: 66,
  adultAthlete: 66,
  grapplingLeader: 66,
  academyCharter: 115,
  eventSanction: 115,
};

export const athleteMonthlyEquivalent = membershipPrices.adultAthlete / 12;
export const athleteBilling = `Equivalent to $${athleteMonthlyEquivalent.toFixed(2)} per month, billed annually at $${membershipPrices.adultAthlete}. Monthly installment payments are not offered.`;

export const insurance = {
  period: "2025–26",
  accidentMedicalMaximum: 100000,
  accidentalDeath: 20000,
  accidentalDismemberment: 20000,
  deductiblePerInjury: 300,
  treatmentStartDays: 90,
  expenseWindowDays: 730,
  liabilityPerOccurrence: 1000000,
  liabilityAggregate: 5000000,
  rentedPremises: 1000000,
  hiredNonOwnedAuto: 1000000,
};

export const insuranceDisclaimer = `The insurance information provided is a general summary of USA Grappling's ${insurance.period} insurance information. It does not replace or modify the official insurance contracts. Actual coverage, eligibility, benefits, conditions, exclusions, and claim determinations are governed by the applicable insurance policies. Contact USA Grappling to confirm current coverage.`;
export const benefitDisclaimer = "Membership does not guarantee insurance coverage, competition eligibility, or selection to Team USA. Insurance benefits described are based on the 2025–26 summary; contact USA Grappling to confirm current coverage.";

const athleteFeatures = [
  "Secondary sports accident insurance for eligible activities, subject to policy terms",
  "Applicable general liability protection",
  `${disciplineList} competition opportunities`,
  "Designated Team USA qualification pathways",
  "Membership in the national grappling community",
];

export const memberships = [
  { id: "youth", title: "Youth Athlete Membership", price: membershipPrices.youthAthlete, period: "/year", description: "For youth athletes.", features: athleteFeatures, cta: "Become a Member", popular: false, url: "https://usag.uventex.com/events/event/337467" },
  { id: "adult", title: "Adult Athlete Membership", price: membershipPrices.adultAthlete, period: "/year", description: "For adult athletes.", features: athleteFeatures, cta: "Become a Member", popular: true, url: "https://usag.uventex.com/events/event/337467" },
  { id: "leader", title: "Grappling Leader Membership", price: membershipPrices.grapplingLeader, period: "/year", description: "For coaches, instructors, and officials.", features: ["Applicable insurance protection, subject to policy terms", "USA Grappling organizational affiliation", "Access to applicable programs and opportunities", "Background check & abuse prevention training required"], cta: "Join as Leader", popular: false, url: "https://usag.uventex.com/events/event/337468" },
  { id: "academy", title: "Academy Charter", price: membershipPrices.academyCharter, period: "/year", description: `For ${disciplineList} academies and clubs.`, features: ["Official USA Grappling organizational affiliation", "Applicable general liability protection", "Certificate of Insurance requests, subject to policy requirements", "Individual memberships are separate"], cta: "Become a Chartered Academy", popular: false, url: "https://usag.uventex.com/events/event/337469" },
  { id: "event", title: "Event Sanction", price: membershipPrices.eventSanction, period: "/event", description: `For ${disciplineList} event organizers.`, features: ["Formal USA Grappling event affiliation", "Applicable insurance protection, subject to eligibility and compliance", "Certificate of Insurance requests", "Confirm sanctioning requirements with USA Grappling"], cta: "Sanction Your Event", popular: false, url: MEMBERSHIP_URL },
];