import { describe, expect, test } from "bun:test";
import { competitionDisciplines } from "../src/content/disciplines";
import { allFaqs, faqMarkdown, filterFaqCategories } from "../src/content/faq";
import { faqTextParts } from "../src/content/faqLinks";

describe("official competition disciplines", () => {
  test("recognizes exactly Sport Jiu-Jitsu, Grappling, and Catch Wrestling", () => {
    expect(competitionDisciplines.map((discipline) => discipline.name)).toEqual(["Sport Jiu-Jitsu", "Grappling", "Catch Wrestling"]);
  });
  test("Sport Jiu-Jitsu uses SJJIF and the verified June 2026 download", () => {
    expect(competitionDisciplines.find((discipline) => discipline.id === "sport-jiu-jitsu")).toMatchObject({ authority: "SJJIF", libraryUrl: "https://www.sjjif.com/publicPages/pages?pagesType=rule_book", rulebookUrl: "https://files.sjjif.com/public/assets/2026%20SJJIF%20Rulebook_June%20Version.pdf", format: "PDF" });
  });
  test("Grappling uses UWW and the supplied 2026 download", () => {
    expect(competitionDisciplines.find((discipline) => discipline.id === "grappling")).toMatchObject({ authority: "UWW", libraryUrl: "https://uww.org/governance/grappling-rules", rulebookUrl: "https://cdn.uww.org/2026-08/grappling_rules_2026.pdf", format: "PDF" });
  });
  test("Catch Wrestling uses the official ACWA Word rulebook, not an invented PDF", () => {
    expect(competitionDisciplines.find((discipline) => discipline.id === "catch-wrestling")).toMatchObject({ authority: "ACWA", libraryUrl: "https://www.americancatchwrestling.com/#rules", rulebookUrl: "https://www.americancatchwrestling.com/ACWA_Rulebook.doc", associationUrl: "https://www.americancatchwrestling.com/", format: "Word document" });
  });
  test("each discipline has the same rules URLs in the FAQ and AI export", () => {
    for (const discipline of competitionDisciplines) {
      const faq = allFaqs.find((entry) => entry.id === `${discipline.id}-rules`);
      const urls = faqTextParts(faq?.paragraphs.join("\n") ?? "").filter((part) => part.href).map((part) => part.href);
      expect(urls).toContain(discipline.libraryUrl);
      expect(urls).toContain(discipline.rulebookUrl);
      expect(faqMarkdown()).toContain(discipline.rulebookUrl);
    }
  });
  test("Catch Wrestling rules are discoverable by FAQ search", () => {
    expect(filterFaqCategories("catch wrestling ACWA", "competitions").flatMap((category) => category.faqs).map((entry) => entry.id)).toContain("catch-wrestling-rules");
  });
  test("the local rules library is an actionable FAQ link", () => {
    expect(faqTextParts("View /rules for official resources.").filter((part) => part.href).map((part) => part.href)).toEqual(["/rules"]);
    expect(faqMarkdown()).toContain("https://www.usa-grappling.com/rules");
  });
});