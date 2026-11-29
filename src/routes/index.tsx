import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Gauge,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Laptop,
  BatteryCharging,
  Bug,
  Cpu,
} from "lucide-react";
import heroImage from "@/assets/hero-repair.jpg";
import { Button } from "@/components/ui/button";
import { TrustBadges } from "@/components/TrustBadges";
import { repairServices } from "@/data/services";
import { products } from "@/data/products";
import { gbp, useCart } from "@/lib/cart-context";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechHeal — Computer & Phone Repair and Device Sales, UK" },
      {
        name: "description",
        content:
          "UK repair shop for phones, laptops and PCs plus fully tested refurbished devices. Same-day screen and battery repairs, 12-month warranty.",
      },
      {
        property: "og:title",
        content: "TechHeal — Repair · Service · Solutions",
      },
      {
        property: "og:description",
        content:
          "Book a repair or shop fully tested laptops, MacBooks, phones and PCs from our UK shop.",
      },
    ],
  }),
  component: Home,
});

const icons = {
  smartphone: Smartphone,
  laptop: Laptop,
  battery: BatteryCharging,
  bug: Bug,
  cpu: Cpu,
};

const whyUs = [
  {
    icon: Gauge,
    title: "Fast",
    body: "Most phone screens and batteries are fixed while you wait — typically under 90 minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable",
    body: "Original-quality parts, full diagnostics and a 12-month warranty on every repair.",
  },
  {
    icon: Sparkles,
    title: "Professional",
    body: "Certified technicians, transparent pricing and no fix, no fee on all diagnostics.",
  },
];

function Home() {
  const { add } = useCart();
  const featured = products.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-hero">
        <div
          className="absolute inset-0 circuit-grid opacity-60"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Repair · Service · Solutions
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Devices fixed fast.
              <br />
              <span className="text-gradient">Tech you can trust.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">
              TechHeal is your UK workshop for phone, laptop and PC repairs —
              and a shop full of fully tested, battery-checked devices ready to
              take home today.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/repair" hash="book">
                  Book a Repair <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outlineAccent" size="xl">
                <Link to="/shop">Shop Devices</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImage}
              alt="TechHeal technician repairing a smartphone circuit board"
              width={1600}
              height={1000}
              className="w-full rounded-2xl border border-border object-cover shadow-glow"
            />
          </div>
        </div>
      </section>

      <TrustBadges />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold">Why choose us</h2>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Two sides, one standard: workshop-grade repairs and honestly graded
          devices.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {whyUs.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-card"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Popular repairs</h2>
              <p className="mt-2 text-muted-foreground">
                Clear pricing, honest turnaround times.
              </p>
            </div>
            <Button asChild variant="outlineAccent">
              <Link to="/repair">All repair services</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repairServices.slice(0, 3).map((s) => {
              const Icon = icons[s.icon];
              return (
                <div
                  key={s.id}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-primary">
                    {s.fromPrice}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Featured devices</h2>
            <p className="mt-2 text-muted-foreground">
              Refurbished, fully tested and warranty backed.
            </p>
          </div>
          <Button asChild variant="outlineAccent">
            <Link to="/shop">Browse the shop</Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <article
              key={p.id}
              className="overflow-hidden rounded-xl border border-border bg-card"
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.specs}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {gbp(p.price)}
                  </span>
                  <Button size="sm" variant="hero" onClick={() => add(p)}>
                    Add to Cart
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
