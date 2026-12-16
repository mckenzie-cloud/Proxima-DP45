// The Proxima mark: a solution curve sampled at adaptive steps, with one
// highlighted point. Coordinates are traced from proxima-logo-2-adaptive-steps.png.
const POINTS = [
  [17, 194],
  [101, 147],
  [143, 91],
  [178, 40],
  [218, 23], // highlighted step
  [256, 42],
  [302, 109],
  [442, 157],
];
const HIGHLIGHT = 4;

// Catmull-Rom spline -> cubic Bezier, so the curve passes through every dot.
function smoothPath(pts) {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    d += ` C${x1 + (x2 - x0) / 6} ${y1 + (y2 - y0) / 6}, ${
      x2 - (x3 - x1) / 6
    } ${y2 - (y3 - y1) / 6}, ${x2} ${y2}`;
  }
  return d;
}

const PATH = smoothPath(POINTS);

export function LogoMark({ className }) {
  return (
    <svg
      viewBox="0 0 460 210"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d={PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {POINTS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === HIGHLIGHT ? 17 : 15}
          fill={i === HIGHLIGHT ? "var(--brand)" : "currentColor"}
        />
      ))}
    </svg>
  );
}
