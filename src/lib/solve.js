/**
 * Runs the ODE solver in a Web Worker and resolves with typed arrays.
 * Designed to be used as a TanStack Query `mutationFn`.
 *
 * payload: { input, y0, t0, tf, absTol, relTol, timesteppingMethod }
 */
export function solveOde(payload) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(
      new URL("../workers/solverWorker.js", import.meta.url)
    );

    worker.onmessage = (event) => {
      worker.terminate();
      const data = event.data;

      if (data.type === "error") {
        reject(new Error(data.errMessage));
        return;
      }

      resolve({
        dimension: payload.y0.length,
        t: new Float64Array(data.tBuffer), // accepted steps
        y: new Float64Array(data.yBuffer), // row-major [step][component]
        tDense: new Float64Array(data.tDenseBuffer), // with interpolated points
        yDense: new Float64Array(data.yDenseBuffer),
      });
    };

    worker.onerror = (event) => {
      worker.terminate();
      reject(new Error(event.message || "The solver stopped unexpectedly."));
    };

    worker.postMessage(JSON.stringify(payload));
  });
}
