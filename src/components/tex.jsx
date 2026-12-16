import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

/** Renders a LaTeX string. Only pass trusted, developer-written strings. */
export function Tex({ children, display = false, className }) {
  const html = useMemo(
    () =>
      katex.renderToString(children, {
        displayMode: display,
        throwOnError: false,
      }),
    [children, display]
  );
  return (
    <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
