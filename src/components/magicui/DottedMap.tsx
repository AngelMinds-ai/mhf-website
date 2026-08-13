import * as React from "react";
import { createMap } from "svg-dotted-map";
import { cn } from "@/lib/cn";

/**
 * Dotted Map (Magic UI, adapted to MHF tokens).
 *
 * Server component — the point cloud is computed at build time and the pulse
 * rings use SMIL, so the whole thing is static SVG with no client JavaScript.
 */

export type Marker = {
  lat: number;
  lng: number;
  size?: number;
  pulse?: boolean;
};

export function DottedMap({
  width = 150,
  height = 75,
  mapSamples = 5000,
  markers = [],
  dotColor = "currentColor",
  markerColor = "#3f8933",
  dotRadius = 0.2,
  stagger = true,
  pulse = false,
  className,
  style,
  ...svgProps
}: React.SVGProps<SVGSVGElement> & {
  width?: number;
  height?: number;
  mapSamples?: number;
  markers?: Marker[];
  dotColor?: string;
  markerColor?: string;
  dotRadius?: number;
  stagger?: boolean;
  pulse?: boolean;
}) {
  const { points, addMarkers } = createMap({ width, height, mapSamples });
  const processedMarkers = addMarkers(markers);

  // Work out the horizontal step and row index so odd rows can be offset,
  // which reads as a hex grid rather than a rigid lattice.
  const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x);
  const yToRowIndex = new Map<number, number>();
  let step = 0;
  let prevY = Number.NaN;
  let prevXInRow = Number.NaN;

  for (const p of sorted) {
    if (p.y !== prevY) {
      prevY = p.y;
      prevXInRow = Number.NaN;
      if (!yToRowIndex.has(p.y)) yToRowIndex.set(p.y, yToRowIndex.size);
    }
    if (!Number.isNaN(prevXInRow)) {
      const delta = p.x - prevXInRow;
      if (delta > 0) step = step === 0 ? delta : Math.min(step, delta);
    }
    prevXInRow = p.x;
  }
  const xStep = step || 1;

  const offsetFor = (y: number) =>
    stagger && (yToRowIndex.get(y) ?? 0) % 2 === 1 ? xStep / 2 : 0;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      className={cn("text-ink/20", className)}
      style={{ width: "100%", height: "100%", ...style }}
      {...svgProps}
    >
      {points.map((point, index) => (
        <circle
          key={`${point.x}-${point.y}-${index}`}
          cx={point.x + offsetFor(point.y)}
          cy={point.y}
          r={dotRadius}
          fill={dotColor}
        />
      ))}

      {processedMarkers.map((marker, index) => {
        const x = marker.x + offsetFor(marker.y);
        const y = marker.y;
        const r = marker.size ?? dotRadius;
        const shouldPulse = pulse
          ? marker.pulse !== false
          : marker.pulse === true;
        const pulseTo = r * 3.2;

        return (
          <g key={`${marker.x}-${marker.y}-${index}`}>
            <circle cx={x} cy={y} r={r} fill={markerColor} />
            {shouldPulse ? (
              <g pointerEvents="none">
                {[0, 0.9].map((begin) => (
                  <circle
                    key={begin}
                    cx={x}
                    cy={y}
                    r={r}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth={0.3}
                  >
                    <animate
                      attributeName="r"
                      values={`${r};${pulseTo}`}
                      dur="1.8s"
                      begin={`${begin}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.9;0"
                      dur="1.8s"
                      begin={`${begin}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
