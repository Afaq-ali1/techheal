import {
  BatteryCharging,
  PackageCheck,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const badges = [
  { icon: CheckCircle2, label: "Fully Tested" },
  { icon: BatteryCharging, label: "Battery Health Checked" },
  { icon: ShieldCheck, label: "Original Quality Checked" },
  { icon: PackageCheck, label: "Secure Packaging" },
];

export function TrustBadges() {
  return (
    <section
      aria-label="Our quality guarantees"
      className="border-y border-border bg-surface/60"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
        {badges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon
              className="h-5 w-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
