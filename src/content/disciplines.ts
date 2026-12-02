export interface CompetitionDiscipline {
  id: string;
  name: string;
  description: string;
  organization?: string;
  rules: string;
  authority: string;
  libraryUrl: string;
  libraryLabel: string;
  rulebookUrl: string;
  downloadLabel: string;
  revision: string;
  format: "PDF" | "Word document";
  associationUrl?: string;
}

// Official libraries and their linked downloads verified on December 2, 2026.
export const competitionDisciplines: CompetitionDiscipline[] = [
  {
    id: "sport-jiu-jitsu",
    name: "Sport Jiu-Jitsu",
    description: "Sport Jiu-Jitsu is a competitive martial art emphasizing takedowns, positional control, technical proficiency, and submissions.",
    rules: "Rules and regulations are based on the applicable Sport Jiu-Jitsu International Federation (SJJIF) competition rules.",
    authority: "SJJIF",
    libraryUrl: "https://www.sjjif.com/publicPages/pages?pagesType=rule_book",
    libraryLabel: "View Official SJJIF Rules",
    rulebookUrl: "https://files.sjjif.com/public/assets/2026%20SJJIF%20Rulebook_June%20Version.pdf",
    downloadLabel: "Download Sport Jiu-Jitsu Rulebook",
    revision: "2026 Rulebook — June revision",
    format: "PDF",
  },
  {
    id: "grappling",
    name: "Grappling",
    description: "Grappling is a competitive wrestling discipline emphasizing takedowns, positional control, and submission techniques.",
    rules: "Competition rules are based on the applicable United World Wrestling (UWW) International Grappling Rules.",
    authority: "UWW",
    libraryUrl: "https://uww.org/governance/grappling-rules",
    libraryLabel: "View Official UWW Rules",
    rulebookUrl: "https://cdn.uww.org/2026-08/grappling_rules_2026.pdf",
    downloadLabel: "Download Grappling Rulebook",
    revision: "International Grappling Rules — July 2026",
    format: "PDF",
  },
  {
    id: "catch-wrestling",
    name: "Catch Wrestling",
    description: "Catch Wrestling, historically known as catch-as-catch-can wrestling, is a competitive wrestling discipline combining takedowns, positional control, pins, and submissions.",
    organization: "The American Catch Wrestling Association (ACWA), powered by USA Grappling, supports the development, promotion, and organization of competitive Catch Wrestling in the United States.",
    rules: "Competition follows the applicable ACWA rules and regulations.",
    authority: "ACWA",
    libraryUrl: "https://www.americancatchwrestling.com/#rules",
    libraryLabel: "View Official ACWA Rules",
    rulebookUrl: "https://www.americancatchwrestling.com/ACWA_Rulebook.doc",
    downloadLabel: "Download Catch Wrestling Rulebook",
    revision: "ACWA Full Rulebook",
    format: "Word document",
    associationUrl: "https://www.americancatchwrestling.com/",
  },
];

export const disciplineNames = competitionDisciplines.map((discipline) => discipline.name);
export const disciplineList = `${disciplineNames.slice(0, -1).join(", ")}, and ${disciplineNames[disciplineNames.length - 1]}`;
export const disciplineStatement = `USA Grappling supports the development, promotion, and competition opportunities of three distinct disciplines: ${disciplineList}.`;
export const rulesNotice = "Review the official rules and equipment requirements for your specific event and division. Applicable rules, formats, and eligibility requirements may vary by organizer; consult the official federation libraries for updates.";