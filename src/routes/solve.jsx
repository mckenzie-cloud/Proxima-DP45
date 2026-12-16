import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";

import { Alert } from "@/components/ui/alert";
import { solveOde } from "@/lib/solve";
import { ProblemHeader } from "@/features/solver/problem-header";
import { ParameterSelector } from "@/features/solver/parameter-selector";
import { InputData } from "@/features/solver/input-data";
import { PlotData } from "@/features/solver/plot-data";
import { ResultsTable } from "@/features/solver/results-table";

export const Route = createFileRoute("/solve")({
  component: SolverPage,
});

function SolverPage() {
  const [params, setParams] = useState({
    atol: "",
    rtol: "",
    method: "",
    dimension: "",
  });
  const [axis, setAxis] = useState(0);

  // The mutation owns the whole request lifecycle: idle → pending → success/error.
  const solve = useMutation({ mutationFn: solveOde });

  // Any edit makes the previous result (or error) stale.
  const handleEdit = () => {
    if (!solve.isIdle) solve.reset();
  };

  const handleParamsChange = (patch) => {
    handleEdit();
    if ("dimension" in patch) setAxis(0); // the old component may no longer exist
    setParams((prev) => ({ ...prev, ...patch }));
  };

  const parsedDim = parseInt(params.dimension);
  const dimension = Number.isInteger(parsedDim) && parsedDim >= 1 ? parsedDim : 0;

  return (
    <main className="mx-auto w-[min(100%-2.5rem,880px)] pb-20">
      <ProblemHeader />

      <div className="grid gap-5">
        <ParameterSelector params={params} onChange={handleParamsChange} />

        <InputData
          dimension={dimension}
          params={params}
          onEdit={handleEdit}
          onCalculate={solve.mutate}
          isPending={solve.isPending}
        />

        {solve.isError && (
          <Alert variant="destructive">{solve.error.message}</Alert>
        )}

        {solve.isSuccess && (
          <>
            <PlotData
              result={solve.data}
              axis={axis}
              onAxisChange={setAxis}
            />
            <ResultsTable result={solve.data} />
          </>
        )}
      </div>
    </main>
  );
}
