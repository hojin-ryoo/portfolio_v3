import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";

export const alt = "Hojin Ryoo — Personal Hub & Press Kit | Lead AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SWATCHES = ["#3A404E", "#A19E99", "#E2D8C7", "#747883", "#222836"];

function getHeadshotDataUri(): string | null {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "assets",
      "press",
      "hojin-ryoo-headshot.jpg"
    );
    const buffer = fs.readFileSync(filePath);
    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const headshotSrc = getHeadshotDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 56px",
          backgroundColor: "#222836",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(226, 216, 199, 0.38) 0%, rgba(161, 158, 153, 0.18) 38%, rgba(34, 40, 54, 0) 72%), radial-gradient(circle at 14% 78%, rgba(116, 120, 131, 0.28) 0%, rgba(34, 40, 54, 0) 65%), linear-gradient(180deg, #3A404E 0%, #272D3B 55%, #222836 100%)",
          color: "#F4F0E8",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "9px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(226, 216, 199, 0.28)",
              backgroundColor: "rgba(34, 40, 54, 0.65)",
              fontSize: "17px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#E2D8C7",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "999px",
                backgroundColor: "#E2D8C7",
              }}
            />
            Personal Hub &amp; Press Kit
          </div>

          <div
            style={{
              fontSize: "17px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C2BEB6",
            }}
          >
            hojin-ryoo.dev
          </div>
        </div>

        {/* Center frosted focal card with prominent studio headshot */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
            padding: "32px 36px 32px 44px",
            borderRadius: "32px",
            border: "1px solid rgba(226, 216, 199, 0.26)",
            backgroundColor: "rgba(34, 40, 54, 0.66)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: "68px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.04,
                color: "#F4F0E8",
              }}
            >
              Hojin Ryoo
            </div>
            <div
              style={{
                fontSize: "25px",
                fontWeight: 500,
                color: "#E2D8C7",
              }}
            >
              Lead AI Engineer at PwC · New York, NY
            </div>
            <div
              style={{
                fontSize: "21px",
                lineHeight: 1.45,
                color: "#D2CEC6",
              }}
            >
              Leading AI-native engineering teams across voice agents,
              multi-agent systems, cross-platform delivery, and hands-on AI
              workshops.
            </div>
          </div>

          {headshotSrc && (
            <div
              style={{
                display: "flex",
                width: "260px",
                height: "325px",
                borderRadius: "24px",
                overflow: "hidden",
                border: "2px solid rgba(226, 216, 199, 0.42)",
                backgroundColor: "#2C3240",
                flexShrink: 0,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={headshotSrc}
                alt="Hojin Ryoo"
                width={260}
                height={325}
                style={{
                  width: "260px",
                  height: "325px",
                  objectFit: "cover",
                  objectPosition: "50% 15%",
                }}
              />
            </div>
          )}
        </div>

        {/* Bottom signature */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "17px",
              color: "#C2BEB6",
            }}
          >
            <span>3 Teams · 100+ Mentored</span>
            <span>·</span>
            <span>20+ AI POCs (10× Faster)</span>
            <span>·</span>
            <span>6+ Yrs AI &amp; Cloud</span>
            <span>·</span>
            <span>UIUC M.C.S. 4.00</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {SWATCHES.map((hex) => (
              <div
                key={hex}
                style={{
                  width: "28px",
                  height: "11px",
                  borderRadius: "999px",
                  backgroundColor: hex,
                  border: "1px solid rgba(255,255,255,0.22)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
