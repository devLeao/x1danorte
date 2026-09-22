import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "X1 da Norte — Aonde os brabos se encontram";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          backgroundImage:
            "radial-gradient(circle at 78% 20%, rgba(217,164,4,.28), transparent 55%)",
          padding: "64px 72px",
          borderBottom: "18px solid #D9A404",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="" width={190} height={152} style={{ objectFit: "contain" }} />
          <div
            style={{
              display: "flex",
              background: "#D9A404",
              color: "#000",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 6,
              padding: "12px 26px",
            }}
          >
            LIGA OFICIAL DE X1
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color: "#fff", lineHeight: 1.05 }}>
            AONDE OS BRABOS
          </div>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color: "#D9A404", lineHeight: 1.05 }}>
            SE ENCONTRAM
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,.62)", letterSpacing: 2 }}>
          Belo Horizonte · MG — Cinturão do Rei e da Rainha da Norte
        </div>
      </div>
    ),
    size
  );
}
