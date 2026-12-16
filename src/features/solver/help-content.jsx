import { Tex } from "@/components/tex";

const H3 = (props) => (
  <h3 className="mb-1.5 mt-6 text-[15px] font-semibold text-foreground" {...props} />
);
const H4 = (props) => (
  <h4 className="mb-1.5 mt-3.5 text-[13px] font-medium text-muted-foreground" {...props} />
);
const P = (props) => <p className="mb-2" {...props} />;
const Pre = ({ children }) => (
  <pre className="overflow-x-auto rounded-xl bg-secondary px-4 py-3.5 font-mono text-[13px] leading-7 text-foreground">
    {children}
  </pre>
);
const Eqs = ({ children }) => <div className="grid justify-items-center">{children}</div>;

export function DescriptionContent() {
  return (
    <>
      <H3>Dimension</H3>
      <P>
        The number of state variables in the system, i.e. the dimension of the
        solution vector <Tex>{String.raw`\mathbf{y}(t)`}</Tex>.
      </P>

      <H3>Tolerances</H3>
      <P>Control the accuracy of the numerical solution.</P>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <strong>Relative tolerance (rtol)</strong> controls relative error
          (number of correct significant digits).
        </li>
        <li>
          <strong>Absolute tolerance (atol)</strong> controls absolute error,
          especially near zero.
        </li>
      </ul>

      <H3>Controller</H3>
      <P>
        Selects the stepsize controller used by the adaptive solver. Recommended
        controllers for different problem classes can be found in Söderlind [3],
        p. 24.
      </P>

      <H3>Time interval</H3>
      <P>
        Defines the integration interval <Tex>{String.raw`[t_0, t_f]`}</Tex>.
        The solver integrates
      </P>
      <Eqs>
        <Tex display>{String.raw`\frac{dy}{dt} = f(t, y)`}</Tex>
      </Eqs>
      <P>
        from <Tex>{String.raw`t_0`}</Tex> to <Tex>{String.raw`t_f`}</Tex>,
        starting from the initial condition <Tex>{String.raw`y(t_0) = y_0`}</Tex>.
      </P>
    </>
  );
}

export function UsageContent() {
  return (
    <>
      <P>
        Proxima solves systems of ordinary differential equations written in the
        general form
      </P>
      <Eqs>
        <Tex display>{String.raw`\frac{dy}{dt} = f(t, y)`}</Tex>
      </Eqs>
      <P>
        Write one statement per equation, assigning to <code>dy[i]</code>. The
        variables <code>t</code> (time) and <code>y</code> (the state array) are
        available, along with the JavaScript{" "}
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline underline-offset-2"
        >
          Math
        </a>{" "}
        library.
      </P>

      <H3>Example 1: the Lorenz system</H3>
      <P>
        Parameters:{" "}
        <Tex>{String.raw`\sigma = 10,\ \beta = \frac{8}{3},\ \rho = 28`}</Tex>
      </P>
      <Eqs>
        <Tex display>{String.raw`\frac{dy_0}{dt} = \sigma (y_1 - y_0)`}</Tex>
        <Tex display>{String.raw`\frac{dy_1}{dt} = y_0 (\rho - y_2) - y_1`}</Tex>
        <Tex display>{String.raw`\frac{dy_2}{dt} = y_0 y_1 - \beta y_2`}</Tex>
      </Eqs>
      <H4>Input</H4>
      <Pre>
        {`dy[0] = 10 * (y[1] - y[0]);
dy[1] = y[0] * (28 - y[2]) - y[1];
dy[2] = y[0] * y[1] - (8/3) * y[2];`}
      </Pre>

      <H3>Example 2: van der Pol oscillator</H3>
      <P>
        Parameter: <Tex>{String.raw`\mu = 0.2`}</Tex>
      </P>
      <Eqs>
        <Tex display>{String.raw`\frac{dy_0}{dt} = y_1`}</Tex>
        <Tex display>{String.raw`\frac{dy_1}{dt} = \mu (1 - y_0^2) y_1 - y_0`}</Tex>
      </Eqs>
      <H4>Input</H4>
      <Pre>
        {`dy[0] = y[1];
dy[1] = 0.2 * (1 - y[0] * y[0]) * y[1] - y[0];`}
      </Pre>

      <H3>Example 3: trigonometric functions</H3>
      <Eqs>
        <Tex display>{String.raw`\frac{dy_0}{dt} = -2y_0 + 2\cos(t) \sin(2t)`}</Tex>
      </Eqs>
      <H4>Input</H4>
      <Pre>{`dy[0] = -2*y[0] + 2 * Math.cos(t) * Math.sin(2*t);`}</Pre>
    </>
  );
}

export function FaqContent() {
  return (
    <>
      <H3>Is this solver suitable for stiff equations?</H3>
      <P>No.</P>
      <P>
        This solver is designed for non-stiff ODEs. Stiff problems typically
        require implicit methods (such as BDF solvers).
      </P>

      <H3>Is this solver accurate?</H3>
      <P>Yes, within the limits of the chosen tolerances.</P>
      <P>
        Adaptive RK methods are widely used in scientific and engineering
        applications and provide excellent accuracy for non-stiff problems.
      </P>

      <H3>What is an advantage of this solver?</H3>
      <P>
        Unlike many high-level tools, this solver exposes and implements
        step-size control strategies described in the literature. This makes it
        useful for understanding how different controllers influence accuracy,
        efficiency, and solver behavior.
      </P>

      <H3>Who built this solver?</H3>
      <P>
        I am Kento Kentaro, a student from Batangas State University Malvar
        campus. I built this as a student project, inspired by professional
        numerical solvers and classical numerical analysis literature.
      </P>

      <H3>Can this compete with commercial software?</H3>
      <P>Short answer: No.</P>
      <P>
        This is a student project built for learning and experimentation, not a
        replacement for professional numerical software.
      </P>
    </>
  );
}
