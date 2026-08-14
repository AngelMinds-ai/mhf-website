import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/**
 * Site-wide Open Graph / Twitter card image.
 *
 * Generated rather than designed as a file so it always matches the brand
 * tokens, and so a single edit changes every share card. Deliberately typographic:
 * a photograph would need per-page art direction, and a card that shows a
 * stranger's face when someone shares a crisis page is the wrong instinct.
 *
 * Brand typography is fetched at build time with a safe fallback — see
 * loadDisplayFont below.
 */

export const alt = `${site.name} — ${site.motto}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * `next/og` bundles only Geist-Regular. Asking for `fontWeight: 700` without
 * supplying a bold face makes satori silently fall back to regular — the card
 * looks flat and nothing tells you why. So the brand serif is fetched at build
 * time, and if that fetch fails the card renders in the bundled font with no
 * weight claims at all.
 */
async function loadDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => r.text());
    const url = css.match(/src:\s*url\((https:[^)]+\.(?:ttf|otf))\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

const PAPER = "#fbf7ef";
const INK = "#26332b";
const INK_SOFT = "#44534a";
const BRAND = "#275b22";
const TINT = "#edf5e9";
const SUN = "#e9b44c";

export default async function OpengraphImage() {
  const display = await loadDisplayFont();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* soft brand wash, top right */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background: TINT,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 9999,
              background: BRAND,
            }}
          />
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: INK,
              letterSpacing: -0.4,
            }}
          >
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              fontSize: 78,
              ...(display ? { fontFamily: "Fraunces" } : {}),
              color: INK,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            Mental health is health.
          </div>
          <div
            style={{
              fontSize: 34,
              color: INK_SOFT,
              lineHeight: 1.3,
              maxWidth: 880,
            }}
          >
            Support that people can actually reach — across the United States
            and Africa.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 6, borderRadius: 9999, background: SUN }} />
          <div style={{ fontSize: 26, color: INK_SOFT, fontWeight: 600 }}>
            mentalhelpfoundation.org
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(display
        ? {
            fonts: [
              {
                name: "Fraunces",
                data: display,
                style: "normal" as const,
                weight: 600 as const,
              },
            ],
          }
        : {}),
    },
  );
}
