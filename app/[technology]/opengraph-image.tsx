import { ImageResponse } from "next/og";
import { getCommandsByTechnology, getTechnology, technologies } from "@/data";
import { OG_SIZE, OgBrand, OgPill, ogFrame } from "@/lib/og";

// One social preview card per technology, rendered at build time. Command pages
// point their og:image here too (see app/[technology]/[command]/page.tsx).
export const alt = "Command cheat sheet";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return technologies.map((tech) => ({ technology: tech.id }));
}

export default async function TechnologyOpengraphImage({ params }: { params: Promise<{ technology: string }> }) {
  const { technology } = await params;
  const tech = getTechnology(technology);
  const commands = tech ? getCommandsByTechnology(tech.id) : [];
  const categories = [...new Set(commands.map((c) => c.category))].slice(0, 6);
  // Near-black brand colours would vanish on the dark card.
  const accent = tech && !/^#(0|1|2)/i.test(tech.color) ? tech.color : "#fafafa";

  return new ImageResponse(
    (
      <div style={ogFrame}>
        <OgBrand />

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 28, color: accent, fontWeight: 700 }}>{tech?.group ?? ""}</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {`${tech?.name ?? "Commands"} cheat sheet`}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa", lineHeight: 1.3 }}>
            {`${commands.length} commands with flags, examples and gotchas`}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {categories.map((c) => (
            <OgPill key={c} text={c} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
