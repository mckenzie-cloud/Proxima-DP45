import { Suspense, lazy, useMemo } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Plotly is large, so it only loads once there is something to plot.
const PlotChart = lazy(() => import("./plot-chart"));

export function PlotData({ result, axis, onAxisChange }) {
  const { tDense, yDense, dimension } = result;
  const component = Math.min(axis, dimension - 1);

  // Pull one component out of the row-major dense solution.
  const y = useMemo(() => {
    const n = yDense.length / dimension;
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) out[i] = yDense[i * dimension + component];
    return out;
  }, [yDense, dimension, component]);

  return (
    <Card aria-label="Solution plot">
      <CardHeader>
        <CardTitle>Solution</CardTitle>
        <Select
          value={String(component)}
          onValueChange={(v) => onAxisChange(Number(v))}
        >
          <SelectTrigger
            className="w-24"
            aria-label="Solution component to plot"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: dimension }, (_, i) => (
              <SelectItem key={i} value={String(i)}>
                y<sub>{i}</sub>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>

      <Suspense fallback={<div className="h-[400px]" />}>
        <PlotChart x={tDense} y={y} axis={component} />
      </Suspense>
    </Card>
  );
}
