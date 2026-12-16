import { useState } from "react";
import { Tex } from "@/components/tex";
import { Button } from "@/components/ui/button";
import { Card, Eyebrow } from "@/components/ui/card";
import { InputGroup } from "@/components/ui/input";

const setAt = (arr, i, value) => {
  const next = [...arr];
  while (next.length <= i) next.push("");
  next[i] = value;
  return next;
};

/**
 * dimension: validated integer (0 when not set yet)
 * params:    { atol, rtol, method } strings from the parameter card
 * onEdit:    called on every change so stale results can be cleared
 * onCalculate(payload): receives the object the solver worker expects
 */
export function InputData({ dimension, params, onEdit, onCalculate, isPending }) {
  const [equations, setEquations] = useState([]);
  const [initials, setInitials] = useState([]);
  const [t0, setT0] = useState("");
  const [tf, setTf] = useState("");

  if (!dimension) {
    return (
      <p className="text-center text-sm text-muted-foreground">
        Set a dimension to start entering your equations.
      </p>
    );
  }

  const indices = Array.from({ length: dimension }, (_, i) => i);

  const paramsOk = params.atol !== "" && params.rtol !== "" && params.method !== "";
  const equationsOk = indices.every((i) => (equations[i] ?? "").trim() !== "");
  const initialsOk = indices.every(
    (i) => (initials[i] ?? "") !== "" && !Number.isNaN(parseFloat(initials[i]))
  );
  const t0n = parseFloat(t0);
  const tfn = parseFloat(tf);
  const timeOk = !Number.isNaN(t0n) && !Number.isNaN(tfn);
  const orderOk = timeOk && tfn > t0n;
  const ready = paramsOk && equationsOk && initialsOk && orderOk;

  let hint = "";
  if (!paramsOk) hint = "Choose both tolerances and a method above.";
  else if (!equationsOk) hint = "Enter every equation.";
  else if (!initialsOk) hint = "Enter every initial value.";
  else if (!timeOk) hint = "Enter t₀ and t_f.";
  else if (!orderOk) hint = "t_f must be greater than t₀.";

  const handleCalculate = () =>
    onCalculate({
      // One equation per line, so a missing ";" can't merge two statements.
      input: indices.map((i) => equations[i]).join("\n"),
      y0: indices.map((i) => parseFloat(initials[i])),
      t0: t0n,
      tf: tfn,
      absTol: parseFloat(params.atol),
      relTol: parseFloat(params.rtol),
      timesteppingMethod: parseInt(params.method),
    });

  const section = "grid gap-3 border-t py-5 first:border-t-0 first:pt-0";

  return (
    <Card aria-label="Problem definition">
      <div className={section}>
        <Eyebrow>Equations</Eyebrow>
        {indices.map((i) => (
          <InputGroup
            key={i}
            label={<Tex>{String.raw`\frac{dy_{${i}}}{dt}`}</Tex>}
            aria-label={`Equation for dy${i}/dt`}
            placeholder={`dy[${i}] = …;`}
            spellCheck={false}
            value={equations[i] ?? ""}
            onChange={(e) => {
              onEdit();
              setEquations((prev) => setAt(prev, i, e.target.value));
            }}
            inputClassName="font-mono text-sm"
          />
        ))}
      </div>

      <div className={section}>
        <Eyebrow>Initial values</Eyebrow>
        <div className="flex flex-wrap gap-3">
          {indices.map((i) => (
            <InputGroup
              key={i}
              type="number"
              className="w-36"
              label={
                <span>
                  y<sub>{i}</sub>(0)
                </span>
              }
              aria-label={`Initial value y${i} at t0`}
              value={initials[i] ?? ""}
              onChange={(e) => {
                onEdit();
                setInitials((prev) => setAt(prev, i, e.target.value));
              }}
            />
          ))}
        </div>
      </div>

      <div className={section}>
        <Eyebrow>Time interval</Eyebrow>
        <div className="flex flex-wrap gap-3">
          <InputGroup
            type="number"
            className="w-36"
            label={<span>t<sub>0</sub></span>}
            aria-label="Start time t0"
            placeholder="e.g. 0"
            value={t0}
            onChange={(e) => {
              onEdit();
              setT0(e.target.value);
            }}
          />
          <InputGroup
            type="number"
            className="w-36"
            label={<span>t<sub>f</sub></span>}
            aria-label="Final time tf"
            placeholder="e.g. 5"
            value={tf}
            onChange={(e) => {
              onEdit();
              setTf(e.target.value);
            }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t pt-5">
        <Button onClick={handleCalculate} disabled={!ready || isPending}>
          {isPending ? "Calculating…" : "Calculate"}
        </Button>
        {!ready && <span className="text-sm text-muted-foreground">{hint}</span>}
      </div>
    </Card>
  );
}
