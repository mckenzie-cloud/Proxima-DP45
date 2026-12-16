import { cn } from "@/lib/utils";

function Table({ className, ...props }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table
        className={cn("w-full min-w-[650px] caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}
const TableHeader = (props) => <thead {...props} />;
const TableBody = ({ className, ...props }) => (
  <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />
);
const TableRow = ({ className, ...props }) => (
  <tr className={cn("border-b", className)} {...props} />
);
const TableHead = ({ className, ...props }) => (
  <th
    className={cn(
      "bg-background px-4 py-2.5 text-right text-[13px] font-medium text-muted-foreground first:text-left",
      className
    )}
    {...props}
  />
);
const TableCell = ({ className, ...props }) => (
  <td
    className={cn(
      "px-4 py-2.5 text-right font-mono text-[13px] tabular-nums first:text-left",
      className
    )}
    {...props}
  />
);

export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow };
