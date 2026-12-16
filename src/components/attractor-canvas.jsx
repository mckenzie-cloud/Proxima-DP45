import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { Model } from "@/components/model";

// Default export so it can be lazy-loaded (three.js is heavy).
export default function AttractorCanvas() {
  return (
    <Canvas dpr={[1, 2]}>
      <ambientLight intensity={2} />
      {/* Zoom is off so scrolling the page never gets captured by the canvas */}
      <OrbitControls enableZoom={false} />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
      <Environment preset="sunset" />
    </Canvas>
  );
}
