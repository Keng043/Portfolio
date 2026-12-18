import { ImageResponse } from "next/og";

export const alt = "Kong's portfolio, Computer Science and Computer Vision";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: 72, background: "#0a0a0c",
      color: "#eef1ef", border: "12px solid #7fe6a8",
    }}>
      <div style={{ display: "flex", color: "#7fe6a8", fontSize: 24, letterSpacing: 4 }}>KONG // PORTFOLIO</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700 }}>Work &amp; ideas</div>
        <div style={{ display: "flex", color: "#b1b9b4", fontSize: 30 }}>Computer Science · Vision · Security · IoT</div>
      </div>
      <div style={{ display: "flex", color: "#7fe6a8", fontSize: 22 }}>MAEJO UNIVERSITY</div>
    </div>,
    size,
  );
}
