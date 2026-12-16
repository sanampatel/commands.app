import { siteConfig } from "@/lib/site";

// Shared pieces for the build-time social preview cards (app/**/opengraph-image.tsx).
export const OG_SIZE = { width: 1200, height: 630 };

export const ogFrame = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "64px 72px",
  background: "#0a0a0a",
  color: "#fafafa",
  fontFamily: "sans-serif",
} as const;

export function OgBrand() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 64,
          height: 64,
          borderRadius: 14,
          background: "#fafafa",
          color: "#0a0a0a",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        {">_"}
      </div>
      <div style={{ fontSize: 40, fontWeight: 700 }}>{siteConfig.name}</div>
    </div>
  );
}

export function OgPill({ text, accent, muted }: { text: string; accent?: string; muted?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "8px 18px",
        borderRadius: 999,
        fontSize: 24,
        fontWeight: accent ? 700 : 500,
        background: accent ?? (muted ? "transparent" : "#27272a"),
        color: accent ? "#0a0a0a" : muted ? "#a1a1aa" : "#fafafa",
        border: muted ? "1px solid #3f3f46" : "1px solid transparent",
      }}
    >
      {text}
    </div>
  );
}
