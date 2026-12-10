import { ImageResponse } from "next/og";
import { profile } from "@/lib/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Colors mirror the theme tokens in globals.css (bg, ink, accent, muted).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#efede8",
          color: "#1b1a1f",
        }}
      >
        <div style={{ fontSize: 28, color: "#5e5a55" }}>Based in Bandung · Open to remote</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 48, marginTop: 24, color: "#8a4b22" }}>{profile.role}</div>
        </div>
      </div>
    ),
    size,
  );
}
