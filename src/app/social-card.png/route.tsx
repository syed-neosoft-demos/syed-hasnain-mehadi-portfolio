import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f5f8f6",
        color: "#1c2933",
        padding: "60px 72px",
        borderLeft: "16px solid #146c5a",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#146c5a",
          fontSize: 22,
        }}
      >
        <span style={{ letterSpacing: 3 }}>SOFTWARE ENGINEER · MERN STACK</span>
        <span>Mumbai, India</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 76,
            letterSpacing: -3,
            lineHeight: 1.12,
            fontWeight: 700,
          }}
        >
          Syed Hasnain
        </div>
        <div
          style={{
            fontSize: 76,
            letterSpacing: -3,
            lineHeight: 1.12,
            fontWeight: 700,
            color: "#146c5a",
          }}
        >
          Mehadi.
        </div>
        <div
          style={{ fontSize: 30, marginTop: 24 }}
        >{`${profile.role} at ${profile.company}`}</div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #d6e2da",
          paddingTop: 24,
          fontSize: 23,
          color: "#526c5e",
        }}
      >
        <span>React · Next.js · Node.js · TypeScript · AWS</span>
        <span>5+ years</span>
      </div>
    </div>,
    size,
  );
}
