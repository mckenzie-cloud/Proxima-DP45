import { Card, Eyebrow } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// 1e-6 -> "1E-6". Values are kept as strings (Radix Select requires strings).
const tolOptions = (values) =>
  values.map((v) => ({ value: String(v), label: v.toExponential(0).replace("e", "E") }));

const ABS_TOL = tolOptions([1e-6, 1e-7, 1e-8, 1e-9, 1e-10, 1e-11, 1e-12, 1e-13, 1e-14]);
const REL_TOL = tolOptions([1e-4, 1e-5, 1e-6, 1e-7, 1e-8, 1e-9, 1e-10, 1e-11, 1e-12]);
const METHODS = ["STANDARD", "H211PI", "H312PID", "PI42", "PI33", "PI34"].map(
  (label, i) => ({ value: String(i), label })
);

function OptionSelect({ value, onValueChange, placeholder, options }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger aria-label={placeholder}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Controlled: `params` = { atol, rtol, method, dimension } (all strings). */
export function ParameterSelector({ params, onChange }) {
  const dim = parseInt(params.dimension);
  const dimensionInvalid =
    params.dimension !== "" && (Number.isNaN(dim) || dim < 1);

  return (
    <Card className="grid grid-cols-1 gap-x-6 gap-y-5 min-[521px]:grid-cols-2">
      <div className="grid content-start gap-3">
        <Eyebrow>Tolerances</Eyebrow>
        <OptionSelect
          value={params.atol}
          onValueChange={(atol) => onChange({ atol })}
          placeholder="Absolute"
          options={ABS_TOL}
        />
        <OptionSelect
          value={params.rtol}
          onValueChange={(rtol) => onChange({ rtol })}
          placeholder="Relative"
          options={REL_TOL}
        />
      </div>

      <div className="grid content-start gap-3">
        <Eyebrow>Controller</Eyebrow>
        <OptionSelect
          value={params.method}
          onValueChange={(method) => onChange({ method })}
          placeholder="Method"
          options={METHODS}
        />
        <div>
          <Input
            type="number"
            min={1}
            step={1}
            placeholder="Dimension"
            aria-label="Dimension"
            aria-invalid={dimensionInvalid}
            value={params.dimension}
            onChange={(e) => onChange({ dimension: e.target.value })}
          />
          {dimensionInvalid && (
            <p className="mt-1.5 text-xs text-destructive">
              Enter a whole number, 1 or more.
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
