import { Suspense, lazy } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { FaFacebook, FaGithub, FaTiktok } from "react-icons/fa";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/card";
import { ExampleSlider } from "@/components/example-slider";

const AttractorCanvas = lazy(() => import("@/components/attractor-canvas"));

export const Route = createFileRoute("/")({ component: Welcome });

const references = [
  <>
    J.R. Dormand &amp; P.J. Prince (1980).{" "}
    <em>A family of embedded Runge-Kutta formulae</em>. Journal of Computational
    and Applied Mathematics, 6(1), 19-26.
  </>,
  <>
    Gustafsson, K. (1991).{" "}
    <em>
      Control Theoretic Techniques for Stepsize Selection in Explicit
      Runge-Kutta Methods
    </em>
    . ACM Transactions on Mathematical Software, 17(4), 533-554.
  </>,
  <>
    Söderlind, G. (2003). <em>Digital filters in adaptive time-stepping</em>.
    ACM Transactions on Mathematical Software, 29(1), 1-26.
  </>,
  <>
    Söderlind, G. &amp; Wang, L. (2006).{" "}
    <em>Adaptive Time-Stepping and Computational Stability</em>. Journal of
    Computational and Applied Mathematics, 185, 225-243.
  </>,
  <>
    Ranocha, Dalcin, Parsani, Ketcheson (2021).{" "}
    <em>
      Optimized Runge-Kutta Methods with Automatic Step Size Control for
      Compressible Computational Fluid Dynamics
    </em>
    .
  </>,
  <>
    Hairer, Ernst et. al. (1987).{" "}
    <em>Solving Ordinary Differential Equations I: Nonstiff Problems</em>.
    Springer. See pp. 167, 188-191.
  </>,
];

const socials = [
  { href: "https://github.com/mckenzie-cloud", label: "GitHub", Icon: FaGithub },
  { href: "https://www.facebook.com/K.Kxntaro", label: "Facebook", Icon: FaFacebook },
  { href: "https://www.tiktok.com/@kento.kentarooooooo", label: "TikTok", Icon: FaTiktok },
];

function Welcome() {
  return (
    <main className="mx-auto w-[min(100%-2.5rem,1040px)] pb-6">
      <header className="flex flex-col items-center pb-[clamp(2.5rem,7vw,4rem)] pt-[clamp(3.5rem,10vw,6.5rem)] text-center">
        <h1 className="text-[clamp(2.75rem,9vw,5.25rem)] font-bold leading-none tracking-[-0.045em]">
          Proxima DP45
        </h1>
        <p className="mt-7 text-[clamp(1rem,2.4vw,1.1875rem)] font-medium">
          An adaptive stepsize ODE solver developed by Kento Kentaro
        </p>
        <p className="mt-3 max-w-[560px] text-[clamp(0.9375rem,2.2vw,1.0625rem)] leading-relaxed text-muted-foreground">
          An interactive numerical solver for ordinary differential equations,
          designed for non-stiff problems.
        </p>
        <Button asChild size="lg" className="mt-9">
          <Link to="/solve">
            Start Solving
            <ArrowRight />
          </Link>
        </Button>
      </header>

      <figure>
        <div
          role="img"
          aria-label="A slowly rotating 3D model of the Thomas attractor"
          className="h-[clamp(20rem,52vw,32.5rem)] overflow-hidden rounded-[28px] bg-[#08080a]"
        >
          <Suspense fallback={null}>
            <AttractorCanvas />
          </Suspense>
        </div>
        <figcaption className="mt-3.5 text-center text-[13px] text-muted-foreground">
          Thomas attractor · drag to rotate · model{" "}
          <a
            href="https://sketchfab.com/3d-models/attractor4-thomas-504d80be3d7f46a89d9c1af724017240"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            “attractor/4 Thomas”
          </a>{" "}
          by n-, CC BY 4.0
        </figcaption>
      </figure>

      <Alert variant="warning" className="mt-10">
        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-800" />
        <p>
          <strong className="text-amber-800">Experimental Solver.</strong> This
          solver is an experimental research project created for learning and
          exploration. It is not production-ready and has not been validated for
          accuracy, stability, or safety. Results may be inaccurate or unstable.
        </p>
      </Alert>

      <ExampleSlider />

      <footer>
        <section
          aria-labelledby="refs-title"
          className="mt-[clamp(3.5rem,9vw,6rem)] border-t pt-7"
        >
          <Eyebrow id="refs-title">References</Eyebrow>
          <ol className="mt-5 grid gap-[18px]">
            {references.map((ref, i) => (
              <li
                key={i}
                className="grid grid-cols-[2.125rem_1fr] text-[15px] leading-relaxed text-muted-foreground"
              >
                <span className="font-mono text-[13px] text-foreground/80">
                  [{i + 1}]
                </span>
                <span>{ref}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pb-2 pt-6 text-sm text-muted-foreground">
          <p>&copy; 2026 James "Kento Kentaro" Regalado | All Rights Reserved</p>
          <div className="flex gap-[18px]">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-xl text-foreground/80 transition-colors hover:text-brand"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
