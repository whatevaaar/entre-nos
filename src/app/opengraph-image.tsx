import { ImageResponse } from "next/og";

// Imagen de previsualización (unfurl) al compartir el sitio. Estética retro
// crema + sol, acorde al mazo. Se genera en build, sin assets externos.
export const runtime = "edge";
export const alt = "Entre Nos — preguntas para conocerse de verdad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F4ECDA",
          color: "#2A2320",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* sol decorativo */}
        <div
          style={{
            display: "flex",
            fontSize: 120,
            marginBottom: 8,
          }}
        >
          ☼
        </div>
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: "-3px",
          }}
        >
          Entre Nos
        </div>
        <div
          style={{
            fontSize: 42,
            marginTop: 12,
            color: "#6E2410",
            fontWeight: 700,
          }}
        >
          Preguntas para conocerse de verdad
        </div>
        <div
          style={{
            fontSize: 28,
            marginTop: 28,
            color: "#2A2320",
            opacity: 0.6,
          }}
        >
          Gratis · Sin registro · Se juega en persona
        </div>
      </div>
    ),
    size,
  );
}
