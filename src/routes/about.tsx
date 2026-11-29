import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Recycle, Users, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About TechHeal — UK Repair Specialists" },
      {
        name: "description",
        content:
          "TechHeal is a UK repair workshop and refurbished device shop built on transparent pricing, certified technicians and a 12-month warranty on every job.",
      },
      { property: "og:title", content: "About TechHeal" },
      {
        property: "og:description",
        content:
          "A UK repair workshop built on trust, expertise and honest pricing.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Wrench,
    title: "Workshop first",
    body: "Repairs are done in house by certified technicians — nothing is sent away.",
  },
  {
    icon: ShieldCheck,
    title: "Trust by default",
    body: "Fixed quotes before we start, no fix no fee diagnostics, 12-month warranty.",
  },
  {
    icon: Recycle,
    title: "Better for the planet",
    body: "Every refurbished device we sell keeps working tech out of UK landfill.",
  },
  {
    icon: Users,
    title: "People, not tickets",
    body: "Talk to the person fixing your device, in plain English.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">About TechHeal</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Repair · Service · Solutions — from a small bench in Manchester to
            one of the region's most trusted independent repair shops.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            TechHeal started the way most good repair shops do: one technician,
            a soldering iron and a growing pile of devices friends and family
            had been told were beyond saving. Most of them weren't. That
            stubbornness became the business.
          </p>
          <p>
            Today we run a full workshop in the UK covering phones, tablets,
            laptops, MacBooks and desktop PCs. Alongside repairs we sell
            professionally refurbished devices — each one stripped down,
            cleaned, part-checked, battery-health tested and graded honestly
            before it ever reaches the shelf.
          </p>
          <p>
            We quote before we start, we explain what actually went wrong, and
            we back every repair and every device with a 12-month warranty. No
            jargon, no surprise charges, no sending your device off to a
            warehouse for three weeks.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="mt-3 font-semibold text-foreground">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero" size="lg">
            <Link to="/repair" hash="book">
              Book a Repair
            </Link>
          </Button>
          <Button asChild variant="outlineAccent" size="lg">
            <Link to="/contact">Visit the shop</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
