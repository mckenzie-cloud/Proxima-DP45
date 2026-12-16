import { cn } from "@/lib/utils";

const fieldBase =
  "flex h-10 w-full items-center rounded-lg border border-input bg-card text-sm transition-colors hover:border-[#c4c4ca] focus-within:border-foreground";

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldBase,
        "px-3 outline-none placeholder:text-muted-foreground aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

/** An input with a leading label, e.g. "y₀(0)" or "dy₀/dt". */
function InputGroup({ label, className, inputClassName, ...props }) {
  return (
    <label className={cn(fieldBase, "gap-2 px-3", className)}>
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <input
        className={cn(
          "min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground",
          inputClassName
        )}
        {...props}
      />
    </label>
  );
}

export { Input, InputGroup };
