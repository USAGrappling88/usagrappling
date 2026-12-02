import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ExternalLink } from "lucide-react";

import { Helmet } from "react-helmet-async";
import { athleteBilling, benefitDisclaimer, insuranceDisclaimer, MEMBERSHIP_URL, memberships } from "@/content/membership";

const membershipTypes = [
  { ...memberships[0], title: "Athlete Membership", description: `Youth and Adult memberships: $${memberships[0].price} each per year.`, popular: true, cta: "Join as Athlete" },
  ...memberships.slice(2),
];

const Membership = () => {
  return (
    <Layout>
      <Helmet>
        <title>Membership and Benefits | USA Grappling</title>
        <meta name="description" content="Youth Athlete, Adult Athlete, and Grappling Leader memberships are $66 per year. Academy Charters are $115 per year; event sanctioning is $115 per event." />
        <link rel="canonical" href="https://www.usa-grappling.com/membership" />
      </Helmet>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Membership
            </h1>
            <p className="text-primary-foreground/90 text-lg md:text-xl">
              Join the USA Grappling community and get access to sanctioned events, 
              applicable insurance benefits, and Team USA qualification opportunities in Sport Jiu-Jitsu and Grappling.
            </p>
          </div>
        </div>
      </section>

      {/* Membership Types */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {membershipTypes.map((type) => (
              <Card 
                key={type.title} 
                className={`border-border shadow-card relative ${type.popular ? 'ring-2 ring-accent' : ''}`}
              >
                {type.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="font-display text-xl">{type.title}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">${type.price}</span>
                    <span className="text-muted-foreground">{type.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">{type.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {type.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    asChild 
                    className={`w-full h-auto min-h-10 whitespace-normal text-center ${type.popular ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'bg-primary hover:bg-primary/90'}`}
                  >
                    <a href={type.url} target="_blank" rel="noopener noreferrer">
                      {type.cta}
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="max-w-4xl mx-auto mt-10 text-center space-y-3">
            <p className="font-semibold text-foreground">{athleteBilling}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{benefitDisclaimer}</p>
            <Button asChild variant="outline" className="mt-3"><a href="/faq">Membership FAQ</a></Button>
          </div>
        </div>
      </section>

      <section className="pb-12 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <aside className="border-l-4 border-accent bg-secondary p-6">
            <h2 className="font-display text-xl mb-3">Insurance and member protection</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{insuranceDisclaimer}</p>
            <a href="/faq#insurance" className="text-primary underline">Insurance limits, eligibility, and claims</a>
          </aside>
          <div className="mt-8 space-y-3 text-muted-foreground leading-relaxed">
            <p>Individual memberships are separate from an Academy Charter. Sanctioning does not automatically cover everyone at an event; eligibility, membership requirements, policy terms, and event compliance apply.</p>
            <p>Grappling Leaders must complete the required background check and abuse prevention training. Confirm screening, education, and credentialing procedures with USA Grappling.</p>
            <p>Review your account for membership expiration and renewal dates. For refund or automatic renewal questions, contact USA Grappling; for website or account technical issues, email <a href="mailto:support@uventex.com" className="text-primary underline">support@uventex.com</a>.</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Join USA Grappling?
            </h2>
            <p className="text-muted-foreground mb-8">
              Your membership supports the growth of grappling in the United States 
              while providing you with valuable benefits and protections.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              <a href={MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">
                Join Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Membership;
