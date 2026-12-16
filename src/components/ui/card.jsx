import { cn } from "@/lib/utils";

function Card({ className, ...props }) {
  return (
    <section
      data-slot="card"
      className={cn("rounded-xl border bg-card p-6 text-card-foreground", className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }) {
  return (
    <div
      data-slot="card-header"
      className={cn("mb-4 flex items-center justify-between gap-4", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }) {
  return (
    <h2
      data-slot="card-title"
      className={cn("text-lg font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

/** Small uppercase label used above groups of fields. */
function Eyebrow({ className, ...props }) {
  return (
    <h2
      className={cn(
        "text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardTitle, Eyebrow };
