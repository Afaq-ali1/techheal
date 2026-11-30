import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";
import { sendContactMessage } from "@/lib/send-contact-message";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Find Us — TechHeal Manchester" },
      {
        name: "description",
        content:
          "Visit TechHeal at 42 Deansgate, Manchester. Opening hours, phone, WhatsApp and a contact form for repair quotes and device enquiries.",
      },
      { property: "og:title", content: "Contact TechHeal" },
      {
        property: "og:description",
        content:
          "Find our Manchester shop, opening hours, phone, WhatsApp and contact form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      name.trim().length < 2 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      message.trim().length < 10
    ) {
      setError(
        "Please add your name, a valid email and a message of at least 10 characters.",
      );
      return;
    }
    setError("");
    setSending(true);
    try {
      const result = await sendContactMessage({
        data: { name, email, message, website },
      });
      if (!result.ok) {
        setError(
          result.error ??
            "We couldn't send your message right now. Please try again.",
        );
        return;
      }
      setSent(true);
    } catch {
      setError("We couldn't send your message right now. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Contact &amp; location
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Pop in, call, WhatsApp us a photo of the fault, or send a message
            below.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <MapPin className="h-5 w-5 text-primary" aria-hidden="true" /> Our
              shop
            </h2>
            <address className="mt-3 not-italic text-sm text-muted-foreground">
              {site.address.line1}
              <br />
              {site.address.line2}, {site.address.postcode}
              <br />
              {site.address.country}
            </address>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <Clock className="h-5 w-5 text-primary" aria-hidden="true" />{" "}
              Opening hours
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span className="text-muted-foreground">{h.day}</span>
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button asChild variant="hero" size="lg">
              <a href={site.phoneHref}>
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </Button>
            <Button asChild variant="outlineAccent" size="lg">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="Map showing the TechHeal shop location"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </div>

        <div>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <Mail className="h-5 w-5 text-primary" aria-hidden="true" /> Send
              us a message
            </h2>
            {sent ? (
              <div className="mt-6 rounded-lg border border-primary/40 bg-primary/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-3 font-semibold">Thanks — message received</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We reply to most enquiries within a couple of hours during
                  opening times.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="c-name">Name</Label>
                  <Input
                    id="c-name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="c-email">Email</Label>
                  <Input
                    id="c-email"
                    type="email"
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="c-message">How can we help?</Label>
                  <Textarea
                    id="c-message"
                    rows={6}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <div className="absolute -left-[10000px]" aria-hidden="true">
                  <Label htmlFor="c-website">Leave blank</Label>
                  <Input
                    id="c-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  disabled={sending}
                >
                  {sending ? "Sending…" : "Send message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
