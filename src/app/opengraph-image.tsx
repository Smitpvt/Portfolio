import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

// Link-preview card for LinkedIn, WhatsApp, X, Slack, etc. (1200×630).
// Next.js also uses it as the Twitter/X card image via the metadata fallback.
export const alt = "Smit Chavan — Full Stack Developer, Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(
    path.join(process.cwd(), "public/images/smit-portrait-illustrated.jpg"),
  );
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4f3ef",
          padding: 36,
        }}
      >
        {/* Paper sheet */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 56,
            padding: "56px 64px",
            background: "#fdfdfc",
            border: "1px solid #dcdcd9",
            borderRadius: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 22,
                letterSpacing: 3,
                color: "#737373",
                textTransform: "uppercase",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 12, background: "#22c55e" }} />
              Open to work · Mumbai, India
            </div>

            <div
              style={{
                marginTop: 28,
                fontSize: 84,
                fontWeight: 700,
                letterSpacing: -2,
                lineHeight: 1,
                color: "#0a0a0a",
              }}
            >
              Smit Chavan
            </div>
            <div style={{ marginTop: 14, fontSize: 34, color: "#404040" }}>
              Full Stack Developer
            </div>

            <div
              style={{
                marginTop: 40,
                paddingTop: 28,
                borderTop: "2px dashed #dcdcd9",
                fontSize: 34,
                lineHeight: 1.3,
                color: "#0a0a0a",
              }}
            >
              I build web apps people actually use.
            </div>
            <div style={{ marginTop: 14, fontSize: 24, color: "#737373" }}>
              Websites · Dashboards · AI tools
            </div>
          </div>

          {/* Portrait in a framed card, like on the site */}
          <div
            style={{
              display: "flex",
              padding: 10,
              background: "#ffffff",
              border: "1px solid #dcdcd9",
              borderRadius: 22,
              transform: "rotate(2deg)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
            <img
              src={portraitSrc}
              width={300}
              height={360}
              alt=""
              style={{ objectFit: "cover", objectPosition: "top", borderRadius: 14 }}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
