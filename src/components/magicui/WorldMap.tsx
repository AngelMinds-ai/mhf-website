import { DottedMap } from "@/components/magicui/DottedMap";
import { allCountryBranches } from "@/content/organization";
import { cn } from "@/lib/cn";

/**
 * The operating network as a dotted world map.
 *
 * Rendered on the server: `svg-dotted-map` resolves the point cloud at build
 * time, so this ships as static SVG. The marker pulse uses SMIL `<animate>`,
 * which runs without JavaScript.
 */
export function WorldMap({
  className,
  tone = "deep",
}: {
  className?: string;
  tone?: "deep" | "paper";
}) {
  const deep = tone === "deep";
  return (
    <div className={cn("relative", className)}>
      <DottedMap
        width={150}
        height={72}
        mapSamples={4200}
        dotRadius={0.24}
        markerColor={deep ? "#8ecb82" : "#2e6b27"}
        pulse
        className={deep ? "text-white/25" : "text-brand-900/25"}
        markers={allCountryBranches.map((c) => ({
          lat: c.coords.lat,
          lng: c.coords.lng,
          size: 0.95,
          pulse: true,
        }))}
      />
    </div>
  );
}
