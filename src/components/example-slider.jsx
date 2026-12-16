import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const desktop = [0, 1, 2].map((i) => `/images/vanderpol-desktop-${i}.png`);
const mobile = [0, 1, 2, 3].map((i) => `/images/vanderpol-mobile-${i}.png`);

const MOBILE_QUERY = "(max-width: 768px)";

export function ExampleSlider() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const images = isMobile ? mobile : desktop;
  // The two sets differ in length, so keep the index in range.
  const current = index % images.length;
  const prev = () => setIndex((current - 1 + images.length) % images.length);
  const next = () => setIndex((current + 1) % images.length);

  return (
    <section
      aria-labelledby="example-title"
      className="mt-[clamp(3.5rem,9vw,6rem)]"
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <Eyebrow>Example input</Eyebrow>
          <h2
            id="example-title"
            className="mt-1.5 text-[clamp(1.375rem,3.4vw,1.75rem)] font-bold tracking-tight"
          >
            Van der Pol oscillator
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span
            aria-live="polite"
            className="mr-1 whitespace-nowrap text-sm tabular-nums text-[#8a6f5a]"
          >
            {current + 1} / {images.length}
          </span>
          <Button variant="outline" size="icon" onClick={prev} aria-label="Previous step">
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon" onClick={next} aria-label="Next step">
            <ChevronRight />
          </Button>
        </div>
      </div>

      <div className="grid place-items-center overflow-hidden rounded-3xl border bg-card p-[clamp(0.75rem,3vw,1.75rem)]">
        <img
          src={images[current]}
          alt={`Van der Pol example, step ${current + 1} of ${images.length}`}
          className="block h-auto max-w-full"
        />
      </div>
    </section>
  );
}