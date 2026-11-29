import { ImageResponse } from "next/og";
import { profile, hero } from "@/content/profile";
import { SITE_HOST } from "@/lib/site";
import { locales } from "@/i18n/config";

/*
  Link-preview card (Open Graph) for every page, rendered once at build time.
  Shown when the portfolio is shared on LinkedIn, WhatsApp, Slack or email.
  Text comes from content/profile.ts so it never drifts from the site. It stays in English
  for every language: the image renderer ships Latin fonts only.
  Colours mirror the dark-theme tokens in globals.css (the renderer can't read CSS variables).
*/
const PAPER = "#100001"; // --c-paper (dark)
const INK = "#f7f1e3"; // --c-ink (dark)
const INK_2 = "#c9bcae"; // --c-ink-2 (dark)
const ACCENT = "#ffef93"; // --c-accent (dark)
const CRIMSON = "#dc0208"; // --c-crimson

export const alt = `${profile.name} — ${hero.statements.flat().join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Pre-render one card per language at build time (the image is a special Route Handler).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function OpengraphImage() {
  const [claim, twist] = hero.statements.map((lines) => lines.join(" "));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: `radial-gradient(70% 90% at 85% 100%, ${CRIMSON}55, ${PAPER} 70%)`,
          color: INK,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: INK_2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#7fd68f" }} />
          {hero.status} · {hero.eyebrow}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
          <span>{claim}</span>
          <span style={{ color: ACCENT }}>{twist}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28 }}>
          <span style={{ fontWeight: 700 }}>{profile.name}</span>
          <span style={{ color: INK_2 }}>{SITE_HOST}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
