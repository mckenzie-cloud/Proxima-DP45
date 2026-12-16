import createPlotlyComponent from "react-plotly.js/factory";
import Plotly from "plotly.js-basic-dist-min";

// react-plotly.js/factory is CommonJS; unwrap the default export if present.
const factory = createPlotlyComponent.default ?? createPlotlyComponent;
const Plot = factory(Plotly);

const FONT = '"Inter Variable", system-ui, sans-serif';
const GRID = "#eeeef0";

export default function PlotChart({ x, y, axis }) {
  return (
    <Plot
      data={[
        {
          x,
          y,
          type: "scatter",
          mode: "lines",
          line: { color: "#463ce1", width: 2 },
        },
      ]}
      layout={{
        autosize: true,
        paper_bgcolor: "rgba(0,0,0,0)",
        plot_bgcolor: "rgba(0,0,0,0)",
        font: { family: FONT, size: 12, color: "#52525b" },
        margin: { l: 56, r: 16, t: 8, b: 48 },
        xaxis: {
          title: { text: "time (t)", font: { size: 12 } },
          gridcolor: GRID,
          zeroline: false,
        },
        yaxis: {
          title: { text: `y<sub>${axis}</sub>(t)`, font: { size: 12 } },
          gridcolor: GRID,
          zeroline: false,
        },
      }}
      useResizeHandler
      style={{ width: "100%", height: "400px" }}
      config={{ responsive: true, displaylogo: false }}
    />
  );
}
