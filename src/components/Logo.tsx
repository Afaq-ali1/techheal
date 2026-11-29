import { Cog, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-accent-gradient text-primary-foreground">
        <Cog className="h-5 w-5" aria-hidden="true" />
        <Wrench
          className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-background p-0.5 text-primary"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-foreground">
          Tech<span className="text-primary">Heal</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Repair · Service
        </span>
      </span>
    </span>
  );
}
