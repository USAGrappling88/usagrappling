import { athleteBilling, CONTACT_EMAIL, CONTACT_PHONE, FAQ_URL, insurance, insuranceDisclaimer, KNOWLEDGE_BASE_PATH, MEMBERSHIP_URL, membershipPrices, SUPPORT_EMAIL } from "./membership";
import { competitionDisciplines, disciplineList, disciplineStatement, rulesNotice } from "./disciplines";

export interface FaqEntry {
  id: string;
  question: string;
  paragraphs: string[];
  bullets?: string[];
}
export interface FaqCategory {
  id: string;
  title: string;
  faqs: FaqEntry[];
  cta?: { label: string; href: string };
}

const generalContact = `Contact USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`;
const money = (value: number) => `$${value.toLocaleString("en-US")}`;

export const faqTitle = "USA Grappling Membership FAQ";
export const faqDescription = `Membership prices, benefits, insurance and claims, Academy Charters, event sanctioning, athlete safety, ${disciplineList}, official rulebooks, and Team USA opportunities.`;

export const faqCategories: FaqCategory[] = [
  {
    id: "general", title: "General Information", faqs: [
      { id: "about", question: "What is USA Grappling?", paragraphs: [`USA Grappling is a nonprofit national grappling federation dedicated to the growth, development, safety, and recognition of ${disciplineList} in the United States.`, "USA Grappling supports athletes, coaches, academies, event organizers, and the broader grappling community through membership services, competition opportunities, insurance programs, athlete safety initiatives, and organizational support."] },
      { id: "disciplines", question: "What competition disciplines does USA Grappling support?", paragraphs: [disciplineStatement, "Specific competition formats, divisions, rules, and eligibility requirements depend on the applicable event. Team USA opportunities follow the announced qualification and selection processes for the relevant competition."] },
    ],
  },
  {
    id: "membership", title: "Membership and Benefits", cta: { label: "Become a Member", href: MEMBERSHIP_URL }, faqs: [
      { id: "join", question: "How do I become a member?", paragraphs: [`Visit ${MEMBERSHIP_URL}, select the appropriate membership category, complete the registration requirements, and submit payment.`] },
      { id: "pricing", question: "How much does membership cost?", paragraphs: [athleteBilling], bullets: [`Youth Athlete Membership: $${membershipPrices.youthAthlete} per year.`, `Adult Athlete Membership: $${membershipPrices.adultAthlete} per year.`, `Grappling Leader Membership: $${membershipPrices.grapplingLeader} per year.`, `Academy Charter: $${membershipPrices.academyCharter} per year.`, `Event Sanction: $${membershipPrices.eventSanction} per event.`] },
      { id: "benefits", question: "What are the benefits of athlete membership?", paragraphs: ["Applicable athlete membership benefits include the opportunities and protections below. Insurance information is based on the supplied 2025–26 summary; contact USA Grappling to confirm current coverage.", "Membership does not guarantee insurance coverage, competition eligibility, or selection to Team USA."], bullets: ["Secondary sports accident insurance for eligible members and covered activities, subject to policy terms.", "Applicable general liability insurance protection.", `Access to applicable USA Grappling competition opportunities in ${disciplineList}.`, "Opportunities to pursue national and international competition in Sport Jiu-Jitsu and Grappling.", "Opportunities to qualify for Team USA through designated qualification processes.", "Membership in the national grappling community."] },
      { id: "leader", question: "What is a Grappling Leader Membership?", paragraphs: [`Grappling Leader Membership costs $${membershipPrices.grapplingLeader} per year and supports coaches, instructors, and individuals involved in the development of ${disciplineList}. Applicable benefits include insurance protection subject to policy terms, organizational affiliation, and access to applicable USA Grappling programs and opportunities.`, "USA Grappling's approved membership guidance requires background checks and abuse prevention training. All coaches and officials must hold a current Grappling Leaders Card to participate in NCGA or USA Grappling events. See /coaches-officials for existing application opportunities.", `${generalContact} Confirm the applicable screening, education, and credentialing procedures for your role.`] },
    ],
  },
  {
    id: "insurance", title: "Insurance and Claims", cta: { label: "Contact USA Grappling", href: `mailto:${CONTACT_EMAIL}` }, faqs: [
      { id: "insurance-included", question: "Does USA Grappling membership include insurance?", paragraphs: ["The USA Grappling 2025–26 insurance summary identifies secondary sports accident insurance and general liability insurance for eligible members and covered activities. All coverage is subject to the actual insurance contracts. Contact USA Grappling to confirm current coverage."] },
      { id: "secondary", question: "What is secondary sports accident insurance?", paragraphs: ["Secondary sports accident insurance provides eligible accident-related medical benefits secondary to primary medical insurance, subject to policy terms and conditions. It is not a replacement for comprehensive primary health insurance."] },
      { id: "accident-limits", question: "What are the sports accident insurance limits?", paragraphs: ["According to the supplied USA Grappling 2025–26 insurance summary, the limits are listed below. All benefits are subject to applicable policy terms, conditions, limitations, and exclusions; limits are not guaranteed payouts."], bullets: [`Accident medical expense: ${money(insurance.accidentMedicalMaximum)} maximum benefit.`, `Accidental death: ${money(insurance.accidentalDeath)}.`, `Accidental dismemberment: ${money(insurance.accidentalDismemberment)}.`, `Deductible: ${money(insurance.deductiblePerInjury)} per injury.`] },
      { id: "covered-members", question: "Who is covered by secondary sports accident insurance?", paragraphs: ["The 2025–26 summary identifies USA Grappling athlete members, coach members, event directors, and volunteers. Coverage depends on eligibility, activity, and applicable insurance policy provisions."] },
      { id: "coverage-start", question: "When does coverage begin?", paragraphs: ["According to the 2025–26 insurance summary, coverage begins when membership registration and payment are completed online, subject to applicable policy conditions. Contact USA Grappling to confirm current coverage."] },
      { id: "training", question: "Am I covered during regular training?", paragraphs: ["The 2025–26 insurance summary identifies coverage at eligible USA Grappling practices and events. USA Grappling practices must be organized and supervised by a club representative, and all participants must be USA Grappling members.", "The summary also describes coverage for certain non-sanctioned practices when formally scheduled, supervised, and conducted by a recognized sports organization, association, civic group, or school. Refer specific coverage determinations to USA Grappling."] },
      { id: "travel", question: "Am I covered when traveling to competitions or practices?", paragraphs: ["The 2025–26 insurance summary identifies direct travel to and from USA Grappling events or club practices as a covered activity, subject to applicable policy conditions. Contact USA Grappling for a specific coverage determination."] },
      { id: "medical-deadlines", question: "What are the medical expense deadlines?", paragraphs: ["The supplied 2025–26 summary identifies the conditions below. These are not the only possible claim filing or notification deadlines. Eligible expenses are also subject to usual and customary charges for the geographic area where services are provided."], bullets: ["The accident must occur while the individual is a USA Grappling member.", `Care and treatment expenses must begin within ${insurance.treatmentStartDays} days of the injury.`, `Eligible expenses must be incurred within ${insurance.expenseWindowDays} days following the accident.`] },
      { id: "exclusions", question: "What is excluded from sports accident insurance?", paragraphs: ["The supplied 2025–26 insurance summary identifies the exclusions below. Additional exclusions may apply under the official insurance policy."], bullets: ["Aircraft-related accidents involving owned, leased, or operated aircraft.", "Disease or illness.", "Intoxication or narcotic use.", "Suicide or intentional injury.", "War, military action, or service in the armed forces."] },
      { id: "liability", question: "What is general liability insurance?", paragraphs: ["General liability insurance provides protection against certain third-party claims involving bodily injury, personal injury, property damage, and participant legal liability, subject to the applicable policy."] },
      { id: "liability-limits", question: "What are the general liability insurance limits?", paragraphs: ["According to the supplied 2025–26 insurance summary, the limits and provisions are listed below, subject to applicable policy requirements. Member clubs must comply with USA Grappling's Policy on Abuse and Harassment."], bullets: [`${money(insurance.liabilityPerOccurrence)} per occurrence.`, `${money(insurance.liabilityAggregate)} aggregate.`, `${money(insurance.rentedPremises)} damage to rented premises.`, `${money(insurance.hiredNonOwnedAuto)} hired and non-owned automobile coverage.`, "Participant legal liability coverage included.", "Sexual abuse and molestation coverage included, subject to applicable policy requirements."] },
      { id: "liability-members", question: "Who is covered by general liability insurance?", paragraphs: ["The supplied 2025–26 insurance summary identifies eligible athlete members, coach members, event directors, volunteers, and USA Grappling Chartered Clubs. Actual eligibility and coverage are governed by the applicable policy."] },
      { id: "property", question: "Does the policy cover personal belongings or academy equipment?", paragraphs: ["The general liability policy is intended to cover eligible third-party claims, not general property coverage for personal belongings or club-owned equipment. Clubs should consult a qualified insurance representative regarding additional insurance requirements."] },
      { id: "business-insurance", question: "Does USA Grappling insurance replace my academy's business insurance?", paragraphs: ["USA Grappling insurance provides specified benefits under its applicable policies. Academies should independently evaluate their business, property, automobile, employment, and other insurance needs with a qualified insurance representative."] },
      { id: "claim", question: "How do I file an insurance claim?", paragraphs: [`Contact USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE} for assistance initiating a claim. Provide contact information, membership information, and a brief description of the incident. USA Grappling will provide guidance regarding the appropriate claims process.`, "Do not submit confidential medical information through unsecured website forms."] },
      { id: "certificate", question: "How do I request a Certificate of Insurance?", paragraphs: [`Eligible clubs and event organizers may request a Certificate of Insurance or additional insured status through the applicable sanctioning process or by contacting USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE}. Additional insured status is subject to applicable policy requirements.`] },
      { id: "insurance-disclaimer", question: "Which insurance terms govern coverage?", paragraphs: [insuranceDisclaimer] },
    ],
  },
  {
    id: "academies", title: "Academy Charters", cta: { label: "Become a Chartered Academy", href: MEMBERSHIP_URL }, faqs: [
      { id: "charter", question: "What is a USA Grappling Academy Charter?", paragraphs: [`An Academy Charter establishes an organizational affiliation between an eligible academy or club in ${disciplineList} and USA Grappling. The annual Academy Charter fee is $${membershipPrices.academyCharter}.`] },
      { id: "charter-benefits", question: "What are the benefits of becoming a Chartered Academy?", paragraphs: ["Applicable benefits include USA Grappling organizational affiliation, general liability insurance protection, and access to Certificate of Insurance requests, subject to policy requirements. Insurance information is based on the 2025–26 summary; confirm current coverage with USA Grappling.", `${generalContact} Confirm additional approved affiliation benefits and requirements.`] },
      { id: "individual-memberships", question: "Does an Academy Charter include individual athlete memberships?", paragraphs: ["An Academy Charter does not automatically provide individual athlete memberships. Individual memberships are separate from academy affiliation.", `${generalContact} Confirm the individual athlete and coach membership requirements that apply to your academy and activities.`] },
    ],
  },
  {
    id: "sanctioning", title: "Event Sanctioning", cta: { label: "Sanction Your Event", href: MEMBERSHIP_URL }, faqs: [
      { id: "sanction", question: "What is USA Grappling event sanctioning?", paragraphs: [`Event sanctioning establishes a formal relationship between an eligible event in ${disciplineList} and USA Grappling. The event sanction fee is $${membershipPrices.eventSanction} per event.`] },
      { id: "sanction-benefits", question: "What are the benefits of sanctioning an event?", paragraphs: ["Applicable benefits may include insurance protection, Certificate of Insurance requests, and organizational affiliation, subject to applicable sanctioning requirements and insurance conditions. Insurance information is based on the 2025–26 summary; confirm current coverage with USA Grappling.", `${generalContact} Confirm the services and requirements applicable to your event.`] },
      { id: "sanction-how", question: "How do I sanction an event?", paragraphs: [`Visit ${MEMBERSHIP_URL} or contact USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE}. Event organizers should be prepared to provide event dates, location, organizer information, anticipated participation, and facility insurance requirements.`] },
      { id: "event-coverage", question: "Does sanctioning automatically cover everyone at my event?", paragraphs: ["Coverage depends on insurance policy terms, participant eligibility, membership requirements, and event compliance. Contact USA Grappling to confirm applicable requirements; sanctioning is not a guarantee of coverage for everyone at an event."] },
    ],
  },
  {
    id: "safety", title: "Background Checks and Athlete Safety", faqs: [
      { id: "screening", question: "Does USA Grappling require background checks?", paragraphs: ["USA Grappling incorporates background screening into its athlete safety and organizational protection initiatives. Approved Grappling Leader membership guidance requires background checks and abuse prevention training. Specific requirements depend on the individual's role and applicable USA Grappling policies.", `${generalContact} Confirm screening requirements, procedures, fees, and renewal intervals for your role.`] },
      { id: "training-safety", question: "Does USA Grappling require abuse prevention training?", paragraphs: ["USA Grappling promotes athlete safety and abuse prevention. Approved Grappling Leader membership guidance requires abuse prevention training. Individuals working with athletes may be subject to applicable education, training, and conduct requirements.", `${generalContact} Confirm the approved provider, course, procedures, and timing for your role.`] },
      { id: "report-safety", question: "How do I report an athlete safety concern?", paragraphs: [`Contact USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE} to request guidance regarding the appropriate reporting process. For an immediate emergency or threat to personal safety, call 911. This does not replace applicable mandatory reporting obligations.`] },
    ],
  },
  {
    id: "competitions", title: "Competition Disciplines and Rules", cta: { label: "View Competition Calendar", href: "/events" }, faqs: [
      { id: "eligibility", question: "Who is eligible to compete?", paragraphs: ["Competition eligibility depends on the specific event's membership requirements, age divisions, weight categories, competition rules, and qualification criteria. Athletes should review official event information before registering. Membership alone does not guarantee competition eligibility."] },
      { id: "event-registration", question: "How do I register for events?", paragraphs: ["Review the USA Grappling competition calendar at /events and follow the registration link for the specific event. Registration platforms, rules, and eligibility requirements may vary by organizer. Preserve and use the official event-specific registration destination.", `USA Grappling membership registration is separate and is available at ${MEMBERSHIP_URL}. For account or registration technical issues, contact ${SUPPORT_EMAIL}.`] },
      { id: "competition-rules", question: "Where can I find competition rules and uniform requirements?", paragraphs: [`View the USA Grappling rules library at /rules for ${disciplineList}.`, rulesNotice, "Physical gi uniform requirements may apply where specified by the event's rules."] },
      ...competitionDisciplines.map((discipline) => ({ id: `${discipline.id}-rules`, question: `What is ${discipline.name} and which rules apply?`, paragraphs: [discipline.description, ...(discipline.organization ? [discipline.organization] : []), discipline.rules, `${discipline.libraryLabel}: ${discipline.libraryUrl}`, `${discipline.downloadLabel} (${discipline.revision}; ${discipline.format}): ${discipline.rulebookUrl}`, ...(discipline.associationUrl ? [`Visit American Catch Wrestling Association: ${discipline.associationUrl}`] : [])] })),
    ],
  },
  {
    id: "team-usa", title: "Team USA and International Competition", cta: { label: "Explore Team USA Opportunities", href: "/team-usa" }, faqs: [
      { id: "team-qualification", question: "How do I qualify for Team USA Grappling?", paragraphs: ["Athletes seeking to represent Team USA should participate in the designated qualification and selection process announced for the relevant competition. Qualification requirements may vary by international federation, competition, discipline, age division, and weight category.", "Review the Team USA page at /team-usa and the competition calendar at /events for announced qualification schedules and selection requirements. Confirm current opportunities with USA Grappling before registering. Membership alone does not guarantee selection to Team USA."] },
      { id: "team-petition", question: "Can I petition for a Team USA position?", paragraphs: ["USA Grappling provides a World Team petition form at /world-team-petition. Petition selections are subject to review and approval, applicable roster availability, and eligibility requirements. A petition is not a guarantee of selection or funding. Contact USA Grappling to confirm the process for the relevant competition."] },
    ],
  },
  {
    id: "collegiate", title: "Collegiate Grappling", cta: { label: "Explore Collegiate Grappling", href: "/collegiate" }, faqs: [
      { id: "college", question: "Does USA Grappling support collegiate grappling?", paragraphs: ["USA Grappling supports the development of collegiate grappling. Interested athletes and collegiate clubs can review /collegiate and the National Collegiate Grappling Association resources at https://www.thencga.org for participation and registration information."] },
    ],
  },
  {
    id: "renewals", title: "Membership Renewals and Refunds", cta: { label: "Manage Membership", href: MEMBERSHIP_URL }, faqs: [
      { id: "duration", question: "How long does membership last?", paragraphs: ["Youth Athlete, Adult Athlete, Grappling Leader, and Academy Charter memberships are offered annually. Members should review their accounts for specific expiration and renewal dates."] },
      { id: "renew", question: "How do I renew my membership?", paragraphs: [`Log in to the USA Grappling membership registration platform at ${MEMBERSHIP_URL} and review membership status and available renewal options. Contact ${SUPPORT_EMAIL} for technical difficulties.`] },
      { id: "auto-renew", question: "Does my membership automatically renew?", paragraphs: ["Refer to the applicable membership terms and your account settings. Do not assume automatic renewal is enabled. Contact USA Grappling to confirm membership arrangements, or contact support@uventex.com for account technical issues."] },
      { id: "refund", question: "Can I receive a membership refund?", paragraphs: [`Contact USA Grappling at ${CONTACT_EMAIL} or ${CONTACT_PHONE} regarding membership refund requests. Refund eligibility depends on applicable membership terms and the circumstances of the request.`] },
    ],
  },
  {
    id: "support", title: "Website and Technical Support", cta: { label: "Email Technical Support", href: `mailto:${SUPPORT_EMAIL}` }, faqs: [
      { id: "technical-support", question: "Who should I contact for technical support?", paragraphs: [`All website, account access, and membership registration platform technical issues should be directed to ${SUPPORT_EMAIL}.`, "Include the member's name, account email address, a description of the issue, and a screenshot of the error. Never send passwords or complete payment card information."], bullets: ["Login difficulties and password reset issues.", "Registration errors and duplicate accounts.", "Technical payment processing problems.", "Digital membership card access.", "Document upload problems.", "Website functionality issues."] },
      { id: "contact", question: "How do I contact USA Grappling?", paragraphs: ["For general inquiries, membership benefits, insurance assistance, academy affiliation, event sanctioning, competition opportunities, sponsorship, and organizational partnerships, contact USA Grappling."], bullets: ["Website: https://usagrappling.com", `Email: ${CONTACT_EMAIL}`, `Telephone: ${CONTACT_PHONE}`, `Membership registration: ${MEMBERSHIP_URL}`, `Technical support: ${SUPPORT_EMAIL}`] },
    ],
  },
];

export const allFaqs = faqCategories.flatMap((category) => category.faqs);
export const faqPreview = allFaqs.filter((entry) => ["benefits", "event-registration", "eligibility"].includes(entry.id));
export const faqAnswerText = (entry: FaqEntry) => [...entry.paragraphs, ...(entry.bullets ?? [])].join("\n\n");

export function filterFaqCategories(search: string, categoryId = "all"): FaqCategory[] {
  const terms = search.trim().toLocaleLowerCase("en-US").split(/\s+/).filter(Boolean);
  return faqCategories.filter((category) => categoryId === "all" || category.id === categoryId).map((category) => ({
    ...category,
    faqs: category.faqs.filter((entry) => {
      const text = `${category.title} ${entry.question} ${faqAnswerText(entry)}`.toLocaleLowerCase("en-US");
      return terms.every((term) => text.includes(term));
    }),
  })).filter((category) => category.faqs.length > 0);
}

export function faqSchema() {
  return { "@context": "https://schema.org", "@type": "FAQPage", "@id": FAQ_URL, mainEntity: allFaqs.map((entry) => ({ "@type": "Question", name: entry.question, acceptedAnswer: { "@type": "Answer", text: faqAnswerText(entry) } })) };
}

export function faqMarkdown() {
  const absolute = (text: string) => text.replace(/(?<![\w/:])\/(coaches-officials|world-team-petition|team-usa|collegiate|events|rules)\b/g, "https://www.usa-grappling.com/$1");
  return [
    `# ${faqTitle}`, `Public FAQ: ${FAQ_URL}`, `Knowledge base: https://www.usa-grappling.com${KNOWLEDGE_BASE_PATH}`,
    `## Insurance notice\n\n${insuranceDisclaimer}`,
    ...faqCategories.map((category) => `## ${category.title}\n\n${category.faqs.map((entry) => `### ${entry.question}\n\n${absolute(entry.paragraphs.join("\n\n"))}${entry.bullets ? `\n\n${entry.bullets.map((bullet) => `- ${absolute(bullet)}`).join("\n")}` : ""}`).join("\n\n")}${category.cta ? `\n\n${category.cta.label}: ${category.cta.href.startsWith("/") ? `https://www.usa-grappling.com${category.cta.href}` : category.cta.href}` : ""}`),
  ].join("\n\n") + "\n";
}