import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Smartphone,
  Laptop,
  BatteryCharging,
  Bug,
  Cpu,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { repairServices } from "@/data/services";
import { TrustBadges } from "@/components/TrustBadges";

export const Route = createFileRoute("/repair")({
  head: () => ({
    meta: [
      { title: "Repair Services & Booking — TechHeal UK" },
      {
        name: "description",
        content:
          "Phone screen repair, laptop and PC repair, battery replacement, software fixes and upgrades. Book an appointment online in under a minute.",
      },
      { property: "og:title", content: "Repair Services & Booking — TechHeal" },
      {
        property: "og:description",
        content:
          "Same-day phone repairs and expert laptop and PC service with a 12-month warranty.",
      },
    ],
  }),
  component: RepairPage,
});

const icons = {
  smartphone: Smartphone,
  laptop: Laptop,
  battery: BatteryCharging,
  bug: Bug,
  cpu: Cpu,
};

const times = [
  "09:30",
  "10:30",
  "11:30",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

function RepairPage() {
  const [service, setService] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<null | {
    service: string;
    date: string;
    time: string;
  }>(null);

  const today = new Date().toISOString().slice(0, 10);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !service ||
      !date ||
      !time ||
      name.trim().length < 2 ||
      phone.trim().length < 7
    ) {
      setError(
        "Please choose a service, date and time and add your name and phone number.",
      );
      return;
    }
    setError("");
    setConfirmed({ service, date, time });
  };

  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">Repair services</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Certified technicians, original-quality parts and a 12-month
            warranty on every job. Walk in or book a slot below.
          </p>
        </div>
      </section>

      <TrustBadges />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repairServices.map((s) => {
            const Icon = icons[s.icon];
            return (
              <article
                key={s.id}
                className="rounded-xl border border-border bg-card p-6 shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {s.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-semibold text-primary">
                    {s.fromPrice}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                    {s.turnaround}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="book"
        className="border-t border-border bg-surface/40 scroll-mt-20"
      >
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold">Book an appointment</h2>
          <p className="mt-2 text-muted-foreground">
            Pick a service and a slot — we'll confirm by text within the hour.
          </p>

          {confirmed ? (
            <div className="mt-8 rounded-xl border border-primary/40 bg-primary/10 p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">Booking confirmed</h3>
              <p className="mt-2 text-muted-foreground">
                {confirmed.service} on {confirmed.date} at {confirmed.time}.
                We've sent the details to you and a technician will be waiting.
              </p>
              <Button
                variant="outlineAccent"
                className="mt-6"
                onClick={() => {
                  setConfirmed(null);
                  setService("");
                  setDate("");
                  setTime("");
                  setName("");
                  setPhone("");
                  setEmail("");
                  setNotes("");
                }}
              >
                Book another repair
              </Button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="mt-8 grid gap-5 rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="grid gap-2">
                <Label htmlFor="service">Service</Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger id="service">
                    <SelectValue placeholder="Choose a repair service" />
                  </SelectTrigger>
                  <SelectContent>
                    {repairServices.map((s) => (
                      <SelectItem key={s.id} value={s.title}>
                        {s.title} · {s.fromPrice}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="time">Time</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger id="time">
                      <SelectValue placeholder="Pick a slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {times.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    maxLength={20}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input
                  id="email"
                  type="email"
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">Describe the fault (optional)</Label>
                <Textarea
                  id="notes"
                  rows={4}
                  maxLength={800}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button type="submit" variant="hero" size="lg">
                Confirm booking
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
