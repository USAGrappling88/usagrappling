import { describe, expect, test } from "bun:test";
import { athleteMonthlyEquivalent, insurance, membershipPrices, SUPPORT_EMAIL, MEMBERSHIP_URL } from "../src/content/membership";
import { allFaqs, faqCategories, faqMarkdown, faqSchema, filterFaqCategories } from "../src/content/faq";
import { competitionLabel, presentEvent } from "../src/content/competition";
import { faqTextParts } from "../src/content/faqLinks";

describe("approved membership prices", () => {
  test("Youth Athlete costs $66 annually", () => expect(membershipPrices.youthAthlete).toBe(66));
  test("Adult Athlete costs $66 annually", () => expect(membershipPrices.adultAthlete).toBe(66));
  test("Grappling Leader costs $66 annually", () => expect(membershipPrices.grapplingLeader).toBe(66));
  test("Academy Charter costs $115 annually", () => expect(membershipPrices.academyCharter).toBe(115));
  test("Event Sanction costs $115 per event", () => expect(membershipPrices.eventSanction).toBe(115));
  test("annual athlete fee is equivalent to $5.50 per month", () => expect(athleteMonthlyEquivalent).toBe(5.5));
});

describe("documented insurance facts", () => {
  test("reference period is 2025–26", () => expect(insurance.period).toBe("2025–26"));
  test("accident medical maximum is $100,000", () => expect(insurance.accidentMedicalMaximum).toBe(100000));
  test("accidental death limit is $20,000", () => expect(insurance.accidentalDeath).toBe(20000));
  test("accidental dismemberment limit is $20,000", () => expect(insurance.accidentalDismemberment).toBe(20000));
  test("deductible is $300 per injury", () => expect(insurance.deductiblePerInjury).toBe(300));
  test("treatment expense starts within 90 days", () => expect(insurance.treatmentStartDays).toBe(90));
  test("expense window is 730 days", () => expect(insurance.expenseWindowDays).toBe(730));
  test("liability occurrence limit is $1,000,000", () => expect(insurance.liabilityPerOccurrence).toBe(1000000));
  test("liability aggregate is $5,000,000", () => expect(insurance.liabilityAggregate).toBe(5000000));
  test("rented-premises limit is $1,000,000", () => expect(insurance.rentedPremises).toBe(1000000));
  test("hired/non-owned auto limit is $1,000,000", () => expect(insurance.hiredNonOwnedAuto).toBe(1000000));
});

describe("public knowledge and discovery", () => {
  test("membership destination is the approved Uventex portal", () => expect(MEMBERSHIP_URL).toBe("https://usag.uventex.com/memberships"));
  test("technical support goes to Uventex", () => expect(SUPPORT_EMAIL).toBe("support@uventex.com"));
  test("search matches questions and answer terms together", () => expect(filterFaqCategories("deductible 300").flatMap((category) => category.faqs).map((entry) => entry.id)).toEqual(["accident-limits"]));
  test("category filter scopes search", () => expect(filterFaqCategories("insurance", "academies").map((category) => category.id)).toEqual(["academies"]));
  test("no-match returns no questions", () => expect(filterFaqCategories("impossible-phrase-987654")).toEqual([]));
  test("empty search returns all categories", () => expect(filterFaqCategories("").length).toBe(11));
  test("FAQ identifiers are unique", () => expect(new Set(allFaqs.map((entry) => entry.id)).size).toBe(allFaqs.length));
  test("every approved answer participates in both public exports", () => {
    expect(faqSchema().mainEntity.length).toBe(allFaqs.length);
    expect(faqMarkdown().split(/^### /m).length - 1).toBe(allFaqs.length);
    expect(faqCategories.length).toBe(11);
  });
  test("support and phone links are actionable without trailing punctuation", () => expect(faqTextParts("Email support@uventex.com. Call 512-886-3151.").filter((part) => part.href).map((part) => part.href)).toEqual(["mailto:support@uventex.com", "tel:+15128863151"]));
});

describe("official terminology with integration compatibility", () => {
  test("legacy Gi label displays Sport Jiu-Jitsu", () => expect(competitionLabel("Gi")).toBe("Sport Jiu-Jitsu"));
  test("legacy Nogi label displays Grappling", () => expect(competitionLabel("Nogi")).toBe("Grappling"));
  test("reviewed event corrections preserve registration URLs and dates", () => {
    const event = { id: "905d04b1-a074-4d34-ae23-da670fe4b2c7", name: "Houston Sport Jiu-Jitsu Gi Open", notes: "SJJIF Gi rules", registration_url: "https://example.com/gi-event", event_date: "2026-06-27" };
    const shown = presentEvent(event);
    expect(shown.name).toBe("Houston Sport Jiu-Jitsu Open");
    expect(shown.registration_url).toBe("https://example.com/gi-event");
    expect(shown.event_date).toBe("2026-06-27");
    expect(event.name).toBe("Houston Sport Jiu-Jitsu Gi Open");
  });
  test("unreviewed third-party titles are not blindly rewritten", () => {
    const event = { id: "third-party", name: "Official Third Party Gi Championship", notes: 'Historical quote: "Gi competition"' };
    expect(presentEvent(event)).toEqual(event);
  });
});