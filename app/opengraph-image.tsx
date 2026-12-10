import { ImageResponse } from "next/og";

export const alt = "Hojin Ryoo — Personal Hub & Press Kit | Lead AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SWATCHES = ["#3A404E", "#A19E99", "#E2D8C7", "#747883", "#222836"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#222836",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(226, 216, 199, 0.36) 0%, rgba(161, 158, 153, 0.16) 36%, rgba(34, 40, 54, 0) 70%), radial-gradient(circle at 14% 78%, rgba(116, 120, 131, 0.28) 0%, rgba(34, 40, 54, 0) 65%), linear-gradient(180deg, #3A404E 0%, #272D3B 55%, #222836 100%)",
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
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(226, 216, 199, 0.28)",
              backgroundColor: "rgba(34, 40, 54, 0.65)",
              fontSize: "18px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#E2D8C7",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#E2D8C7",
              }}
            />
            Personal Hub &amp; Press Kit
          </div>

          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C2BEB6",
            }}
          >
            hojin-ryoo.dev
          </div>
        </div>

        {/* Center frosted focal card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            padding: "42px 48px",
            borderRadius: "32px",
            border: "1px solid rgba(226, 216, 199, 0.24)",
            backgroundColor: "rgba(34, 40, 54, 0.62)",
          }}
        >
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#F4F0E8",
            }}
          >
            Hojin Ryoo
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#E2D8C7",
            }}
          >
            Lead AI Engineer at PwC · New York, NY · UIUC M.C.S. (4.00)
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#D2CEC6",
              maxWidth: "880px",
            }}
          >
            Leading AI-native engineering teams across voice agents, multi-agent
            systems, rapid cross-platform delivery, and hands-on AI workshops.
          </div>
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
              gap: "28px",
              fontSize: "18px",
              color: "#C2BEB6",
            }}
          >
            <span>3 Teams · 8+ Engineers</span>
            <span>·</span>
            <span>20+ AI POCs (10× Faster)</span>
            <span>·</span>
            <span>6+ Yrs AI &amp; Cloud</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {SWATCHES.map((hex) => (
              <div
                key={hex}
                style={{
                  width: "30px",
                  height: "12px",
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
