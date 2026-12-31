"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import PlanView from "./PlanView";

const HeroSceneCanvas = dynamic(() => import("./HeroSceneCanvas"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

type ViewMode = "scene" | "plan";

function SceneLoading() {
  return (
    <div className="hero-scene-loading" aria-hidden="true">
      <span className="hero-loading-mark" />
      <span>Menyiapkan ruang 3D</span>
    </div>
  );
}

export default function HeroShowcase() {
  const [mode, setMode] = useState<ViewMode>("scene");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const isScene = mode === "scene";

  return (
    <div className="hero-scene">
      <div className="hero-scene-frame" data-mode={mode}>
        {isScene ? <HeroSceneCanvas reducedMotion={reducedMotion} /> : <PlanView />}

        <p className="hero-scene-kicker">
          <span className="hero-scene-dot" aria-hidden="true" />
          <span className="hero-kicker-long">{isScene ? "Konsep ruang tamu · 01" : "Rencana ruang tamu · 01"}</span>
          <span className="hero-kicker-short">{isScene ? "Ruang tamu 01" : "Denah 01"}</span>
        </p>

        <div className="hero-view-toggle" role="group" aria-label="Pilih tampilan visual ruang">
          <button type="button" aria-pressed={isScene} onClick={() => setMode("scene")}>
            3D
          </button>
          <button type="button" aria-pressed={!isScene} onClick={() => setMode("plan")}>
            Denah
          </button>
        </div>

        <div className="hero-scene-caption" aria-live="polite">
          <span className="hero-scene-caption-text">
            <small>{isScene ? "Studi konsep · 3D & denah" : "Studi denah · 6.6 × 5.0 m"}</small>
            <strong>{isScene ? "Warm Minimal Living" : "Ruang Tamu"}</strong>
          </span>
          {isScene ? (
            <span className="hero-scene-drag">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 10h14M6 7l-3 3 3 3M14 7l3 3-3 3" />
              </svg>
              <span className="hero-drag-pointer">Seret untuk memutar</span>
              <span className="hero-drag-touch">Geser untuk memutar</span>
            </span>
          ) : (
            <span className="hero-scene-legend">
              <i aria-hidden="true" /> Kayu
              <i aria-hidden="true" /> Linen
              <i aria-hidden="true" /> Terakota
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
