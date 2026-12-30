"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";
import { RoomDiorama, SceneMotionController } from "./RoomModel";

function CameraSetup() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const wide = Math.min(1, Math.max(0, (aspect - 1) / 0.333));
    const distance = 1 - wide * 0.12;

    camera.position.set(9.4 * distance, 0.95 + 6.15 * distance, -0.15 + 11.35 * distance);
    camera.lookAt(0, 0.95, -0.15);
  }, [camera, size]);

  return null;
}

type DragState = {
  pointerId: number;
  startX: number;
  startY: number;
};

export default function HeroSceneCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const [motion] = useState(() => new SceneMotionController());
  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<DragState | null>(null);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
    motion.beginDrag();
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const currentDrag = drag.current;
    if (!currentDrag || currentDrag.pointerId !== event.pointerId) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - currentDrag.startX) / Math.max(rect.width, 1);
    const dy = (event.clientY - currentDrag.startY) / Math.max(rect.height, 1);

    motion.drag(dx, dy);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;

    drag.current = null;
    motion.endDrag(performance.now());
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      ref={stageRef}
      className={`hero-canvas-stage${dragging ? " is-dragging" : ""}`}
      role="img"
      aria-label="Maket 3D ruang tamu bergaya hangat minimalis. Seret ke kiri atau kanan untuk melihat ruangan dari sudut lain."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        shadows
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.65]}
        camera={{ position: [9.4, 7.1, 11.2], fov: 31, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        fallback={<div className="hero-canvas-fallback">Tampilan 3D tidak tersedia di browser ini.</div>}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.06;
        }}
      >
        <CameraSetup />
        <ambientLight intensity={0.55} color="#fff4e6" />
        <hemisphereLight args={["#fff5e8", "#8f7762", 1.15]} />
        <directionalLight
          position={[5.5, 9, 6.5]}
          intensity={2.5}
          color="#fff1df"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-camera-near={1}
          shadow-camera-far={25}
          shadow-bias={-0.0004}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[-4, 5, 2]} intensity={0.55} color="#e8d7c2" />
        <RoomDiorama motion={motion} reducedMotion={reducedMotion} />
        <ContactShadows
          position={[0, -0.445, -0.05]}
          opacity={0.42}
          scale={14}
          blur={2.5}
          far={4}
          resolution={512}
          frames={1}
          color="#4b3527"
        />
      </Canvas>
    </div>
  );
}
