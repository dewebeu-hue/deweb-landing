"use client";

import { useEffect, useRef } from "react";
import { StudioMark } from "./studio-mark";
import { connectFlow, pathHeight } from "./service-flow";

const destinations = [
  ["web-stranice", "Web dizajn", .13, <g key="web">
    <path d="M17 25H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h19a3 3 0 0 1 3 3v9M3 11h25M7 8h.2M10.5 8h.2" />
    <path className="glyph-accent" d="M17 15.5 29 21l-5 2-2 5Z" />
  </g>],
  ["interni-alati", "Aplikacije", .355, <g key="app">
    <path className="glyph-accent" d="m16 3 13 7-13 7-13-7Z" />
    <path d="m3 16 13 7 13-7M3 22l13 7 13-7" />
  </g>],
  ["produkcija", "Video oglasi", .645, <g key="film">
    <path d="M4 12h24v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm0 0L3 7l23-5 1 5ZM9 6l4 4m3-6 4 4" />
    <path className="glyph-accent" d="M4 12h24v5H4zm5 0 4 5m3-5 4 5" />
    <path d="M9 22h7" />
  </g>],
  ["automatizacija", "Automatizacija", .87, <g key="flow">
    <rect x="2.5" y="12" width="8" height="8" rx="2" />
    <path d="M10.5 16h3a2.5 2.5 0 0 0 2.5-2.5v-4A2.5 2.5 0 0 1 18.5 7H21m-8 9a3 3 0 0 1 3 3v3.5a2.5 2.5 0 0 0 2.5 2.5H21" />
    <rect className="glyph-accent" x="21" y="3" width="8" height="8" rx="2" />
    <circle className="glyph-accent" cx="25" cy="25" r="4" />
  </g>],
] as const;

export function ServiceMap() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvas.current) return connectFlow(canvas.current);
  }, []);

  return <nav className="network" aria-label="Istražite usluge">
    <canvas ref={canvas} aria-hidden="true" />
    <div className="flow-brand" style={{ top: pathHeight(.5) * 100 + "%" }} aria-hidden="true"><StudioMark /></div>
    {destinations.map(([section, label, x, icon]) =>
      <a key={section} href={"#" + section} style={{ left: x * 100 + "%", top: pathHeight(x) * 100 + "%" }}
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          const item = document.getElementById(section);
          if (item instanceof HTMLDetailsElement) {
            item.open = true;
            item.querySelector("summary")?.focus({ preventScroll: true });
          }
        }}>
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        <span>{label}</span>
      </a>
    )}
  </nav>;
}
