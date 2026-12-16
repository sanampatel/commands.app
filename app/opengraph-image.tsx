import { ImageResponse } from "next/og";
import { commands, technologies } from "@/data";
import { OG_SIZE, OgBrand, OgPill, ogFrame } from "@/lib/og";
import { siteConfig } from "@/lib/site";

// Social preview card (LinkedIn, X, Slack...). Rendered once at build time.
export const alt = siteConfig.title;
export const size = OG_SIZE;
export const contentType = "image/png";

const AI_TOOLS = ["Claude Code", "Codex CLI", "Gemini CLI", "Copilot CLI", "OpenCode", "Ollama"];
const CLASSICS = ["Git", "Docker", "Kubernetes", "Linux", "AWS", "Laravel", "PostgreSQL"];

export default function OpengraphImage() {
  const commandCount = commands.length.toLocaleString("en-US");

  return new ImageResponse(
    (
      <div style={ogFrame}>
        <OgBrand />

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Your command line cheat sheet
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a1a1aa" }}>
            {`${commandCount} commands across ${technologies.length} tools, with flags, examples and gotchas.`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <OgPill text="New: AI coding agents" accent="#D97757" />
            {AI_TOOLS.map((t) => (
              <OgPill key={t} text={t} />
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {CLASSICS.map((t) => (
              <OgPill key={t} text={t} muted />
            ))}
            <OgPill text="and more" muted />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
