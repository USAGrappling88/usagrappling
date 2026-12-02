import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ChevronDown, Search, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FaqAnswer } from "@/components/membership/FaqAnswer";
import { allFaqs, faqCategories, faqDescription, faqSchema, faqTitle, filterFaqCategories } from "@/content/faq";
import { FAQ_URL, insuranceDisclaimer, MEMBERSHIP_URL, SUPPORT_EMAIL } from "@/content/membership";
import { disciplineList } from "@/content/disciplines";

const FAQ = () => {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const categories = filterFaqCategories(search, categoryId);
  const resultCount = categories.reduce((count, category) => count + category.faqs.length, 0);

  return <Layout>
    <Helmet>
      <title>{faqTitle} | USA Grappling</title>
      <meta name="description" content={faqDescription} />
      <link rel="canonical" href={FAQ_URL} />
      <meta property="og:title" content={`${faqTitle} | USA Grappling`} />
      <meta property="og:description" content={faqDescription} />
      <meta property="og:url" content={FAQ_URL} />
      <meta name="twitter:title" content={`${faqTitle} | USA Grappling`} />
      <meta name="twitter:description" content={faqDescription} />
      <script type="application/ld+json">{JSON.stringify(faqSchema()).replace(/</g, "\\u003c")}</script>
    </Helmet>
    <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Frequently Asked Questions</h1>
        <p className="text-primary-foreground/90 text-lg md:text-xl">Membership, benefits, insurance, and opportunities in {disciplineList}.</p>
      </div>
    </section>

    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative mb-8 max-w-3xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
          <Input aria-label="Search frequently asked questions" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search membership, insurance, competitions…" className="pl-10 pr-12 h-12" />
          {search && <Button variant="ghost" size="icon" aria-label="Clear search" title="Clear search" onClick={() => setSearch("")} className="absolute right-1 top-1"><X className="h-4 w-4" /></Button>}
        </div>
        <div className="lg:hidden mb-6">
          <Select value={categoryId} onValueChange={setCategoryId}>
            <SelectTrigger aria-label="FAQ category" className="h-auto min-h-11 text-left [&>span]:whitespace-normal"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All categories</SelectItem>{faqCategories.map((category) => <SelectItem key={category.id} value={category.id}>{category.title}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="grid lg:grid-cols-[240px_minmax(0,1fr)] gap-8 lg:gap-12">
          <aside className="hidden lg:block">
            <nav aria-label="FAQ categories" className="sticky top-28 space-y-1">
              <Button variant={categoryId === "all" ? "secondary" : "ghost"} onClick={() => setCategoryId("all")} aria-pressed={categoryId === "all"} className="w-full justify-start">All categories</Button>
              {faqCategories.map((category) => <Button key={category.id} variant={categoryId === category.id ? "secondary" : "ghost"} aria-pressed={categoryId === category.id} onClick={() => setCategoryId(category.id)} className="w-full h-auto py-3 justify-start whitespace-normal text-left leading-relaxed">{category.title}</Button>)}
            </nav>
          </aside>
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground mb-6" role="status" aria-live="polite">{resultCount} of {allFaqs.length} questions</p>
            <aside aria-label="Insurance notice" className="bg-secondary border-l-4 border-accent p-5 mb-10">
              <h2 className="font-display text-lg mb-2">Insurance information: 2025–26</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{insuranceDisclaimer}</p>
            </aside>
            <div className="space-y-12">
              {categories.map((category) => <section key={category.id} id={category.id} className="scroll-mt-28" aria-labelledby={`heading-${category.id}`}>
                <h2 id={`heading-${category.id}`} className="font-display text-2xl text-foreground mb-6 flex items-start gap-3"><span className="w-1 h-8 bg-accent rounded-full shrink-0" aria-hidden="true" />{category.title}</h2>
                <div className="space-y-3">
                  {category.faqs.map((entry) => <details key={entry.id} id={`faq-${entry.id}`} className="group bg-card border border-border rounded-lg px-5 md:px-6">
                    <summary className="flex items-center gap-4 justify-between py-5 cursor-pointer list-none font-display font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                      <span>{entry.question}</span><ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <div className="pb-5 text-sm"><FaqAnswer entry={entry} /></div>
                  </details>)}
                </div>
                {category.cta && <Button asChild className="mt-6 h-auto min-h-10 whitespace-normal text-center"><a href={category.cta.href} {...(category.cta.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{category.cta.label}</a></Button>}
              </section>)}
              {categories.length === 0 && <div className="py-8 text-center"><h2 className="font-display text-xl mb-3">No matching questions</h2><Button variant="outline" onClick={() => { setSearch(""); setCategoryId("all"); }}>Reset search</Button></div>}
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="font-display text-3xl text-foreground mb-4">Still Have Questions?</h2>
        <p className="text-muted-foreground mb-8">Contact USA Grappling for membership benefits, insurance, or competition inquiries. For website and account technical issues, email <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary underline">{SUPPORT_EMAIL}</a>.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center"><Button asChild><a href="/contact">Contact USA Grappling</a></Button><Button asChild variant="outline"><a href={MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">Become a Member</a></Button></div>
      </div>
    </section>
  </Layout>;
};

export default FAQ;
