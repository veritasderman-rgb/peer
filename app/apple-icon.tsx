import { ImageResponse } from "next/og";

/* Ikona pro plochu iPhonu a iPadu (apple-touch-icon): stejný znak jako app/icon.svg, jen PNG 180 × 180
   bez zaoblení (rohy si iOS zaoblí sám). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
        <div style={{ width: 68, height: 112, background: "#fec934", clipPath: "polygon(0 0,100% 0,100% 70%,50% 100%,0 70%)" }} />
      </div>
    ),
    size,
  );
}
