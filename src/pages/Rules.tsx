import { Helmet } from "react-helmet-async";
import { Download, ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { competitionDisciplines, disciplineStatement, rulesNotice } from "@/content/disciplines";

const RULES_URL = "https://www.usa-grappling.com/rules";

export default function Rules() {
  return <Layout>
    <Helmet>
      <title>Competition Disciplines &amp; Rules Library | USA Grappling</title>
      <meta name="description" content={disciplineStatement} />
      <link rel="canonical" href={RULES_URL} />
      <meta property="og:title" content="Competition Disciplines & Rules Library | USA Grappling" />
      <meta property="og:description" content={disciplineStatement} />
      <meta property="og:url" content={RULES_URL} />
      <meta name="twitter:title" content="Competition Disciplines & Rules Library | USA Grappling" />
      <meta name="twitter:description" content={disciplineStatement} />
    </Helmet>
    <section className="py-16 md:py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Competition Disciplines &amp; Rules Library</h1>
        <p className="text-lg text-primary-foreground/90 leading-relaxed">{disciplineStatement}</p>
      </div>
    </section>
    <section className="py-8 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <nav aria-label="Competition disciplines" className="flex flex-wrap gap-3 mb-6">
          {competitionDisciplines.map((discipline) => <Button key={discipline.id} asChild variant="outline"><a href={`#${discipline.id}`}>{discipline.name}</a></Button>)}
        </nav>
        <p className="text-sm text-muted-foreground leading-relaxed">{rulesNotice}</p>
      </div>
    </section>
    {competitionDisciplines.map((discipline, index) => <section key={discipline.id} id={discipline.id} aria-labelledby={`heading-${discipline.id}`} className={`py-12 md:py-16 scroll-mt-24 ${index % 2 === 0 ? "bg-background" : "bg-secondary"}`}>
      <div className="container mx-auto px-4 max-w-5xl">
        <p className="text-sm font-semibold text-accent mb-3">{discipline.authority}</p>
        <h2 id={`heading-${discipline.id}`} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">{discipline.name}</h2>
        <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed mb-6">
          <p>{discipline.description}</p>
          {discipline.organization && <p>{discipline.organization}</p>}
          <p>{discipline.rules}</p>
        </div>
        <p className="text-sm text-muted-foreground mb-5">{discipline.revision} · {discipline.format}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="h-auto min-h-11 whitespace-normal text-left"><a href={discipline.libraryUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />{discipline.libraryLabel}</a></Button>
          <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal text-left"><a href={discipline.rulebookUrl} target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4 shrink-0" aria-hidden="true" />{discipline.downloadLabel}</a></Button>
          {discipline.associationUrl && <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal text-left"><a href={discipline.associationUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />Visit American Catch Wrestling Association</a></Button>}
        </div>
      </div>
    </section>)}
  </Layout>;
}