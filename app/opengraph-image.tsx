import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Deven Rikame, Full Stack and Java Developer. Top 30 of 3,000+ at the CoderInPune Hackathon.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/deven-rikame-profile.jpeg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #0b1f3a 0%, #070d1a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 64px 72px",
            width: 760,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                background: "#5eead4",
              }}
            />
            <div style={{ fontSize: 24, color: "#5eead4", letterSpacing: 1 }}>
              Open to software engineering roles
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
              Deven Rikame
            </div>
            <div style={{ fontSize: 36, color: "#93c5fd", marginTop: 20 }}>
              Full Stack &amp; Java Developer
            </div>
            <div style={{ fontSize: 26, color: "#cbd5e1", marginTop: 18, lineHeight: 1.4 }}>
              Java · Spring Boot · React · Next.js · SQL
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 52,
                padding: "0 20px",
                whiteSpace: "nowrap",
                flexShrink: 0,
                borderRadius: 999,
                border: "2px solid rgba(94, 234, 212, 0.6)",
                color: "#5eead4",
                fontSize: 21,
              }}
            >
              Top 30 of 3,000+ · CoderInPune Hackathon
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                height: 52,
                padding: "0 20px",
                whiteSpace: "nowrap",
                flexShrink: 0,
                borderRadius: 999,
                border: "2px solid rgba(147, 197, 253, 0.45)",
                color: "#cfe0ff",
                fontSize: 21,
              }}
            >
              devenr.vercel.app
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <div
            style={{
              display: "flex",
              width: 340,
              height: 440,
              borderRadius: 32,
              overflow: "hidden",
              border: "3px solid rgba(147, 197, 253, 0.45)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              alt=""
              width={340}
              height={470}
              style={{ objectFit: "cover", objectPosition: "center 28%" }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
