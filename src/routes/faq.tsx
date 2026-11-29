import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Repair Times, Warranty & Payments | TechHeal" },
      {
        name: "description",
        content:
          "Answers on repair turnaround times, our 12-month warranty, walk-ins versus appointments, payment methods and data safety at TechHeal UK.",
      },
      { property: "og:title", content: "TechHeal FAQ" },
      {
        property: "og:description",
        content:
          "Repair turnaround, warranty policy, walk-ins and accepted payment methods.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Everything about turnaround times, warranty, appointments and
            payments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 rounded-xl border border-border bg-card p-6 text-center">
          <p className="font-semibold">Still not sure?</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Send us a message or book a slot and we'll diagnose it for free.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="hero">
              <Link to="/repair" hash="book">
                Book a Repair
              </Link>
            </Button>
            <Button asChild variant="outlineAccent">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
