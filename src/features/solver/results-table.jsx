import { useMemo } from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function ResultsTable({ result }) {
  const { t, y, dimension } = result;
  const nSteps = t.length;

  // Rows are just step indices; cells read straight from the typed arrays,
  // so no per-row objects are created for large solutions.
  const rows = useMemo(() => Array.from({ length: nSteps }, (_, i) => i), [nSteps]);

  const columns = useMemo(
    () => [
      { id: "step", header: "Step", accessorFn: (i) => i },
      { id: "t", header: "Time (t)", accessorFn: (i) => t[i] },
      ...Array.from({ length: dimension }, (_, j) => ({
        id: `y${j}`,
        header: () => (
          <span>
            y<sub>{j}</sub>(n)
          </span>
        ),
        accessorFn: (i) => y[i * dimension + j],
      })),
    ],
    [t, y, dimension]
  );

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  const { pageIndex } = table.getState().pagination;

  return (
    <Card aria-label="Solution table">
      <CardHeader>
        <CardTitle>Steps</CardTitle>
        <span className="text-sm text-muted-foreground">{nSteps} points</span>
      </CardHeader>

      <Table aria-label="solution table">
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((h) => (
                <TableHead key={h.id}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{String(cell.getValue())}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-4 flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous page"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft />
        </Button>
        <span className="text-sm tabular-nums text-muted-foreground">
          Page {pageIndex + 1} of {table.getPageCount()}
        </span>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next page"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <ChevronRight />
        </Button>
      </div>
    </Card>
  );
}
