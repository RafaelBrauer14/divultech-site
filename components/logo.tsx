import { cn } from "@/lib/utils";

export function Logo({ className, name, tagline }: { className?: string; name: string; tagline: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-brand-green"
        style={{ boxShadow: "0 0 8px rgba(0,240,82,0.8)" }}
      />
      <div className="leading-none">
        <div className="font-display text-lg font-semibold tracking-tight text-white">
          {name}
        </div>
        <div className="-mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-brand-green">
          {tagline}
        </div>
      </div>
    </div>
  );
}
