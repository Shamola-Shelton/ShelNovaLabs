import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { projectsData } from "@/data/projectsData";

export const alt = "ShelNova Labs case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug) ?? projectsData[0];
  const font = await readFile(join(process.cwd(), "assets/fonts/SpaceGrotesk-SemiBold.woff"));
  const lockup = await readFile(join(process.cwd(), "public/brand/shelnova-labs-primary.svg"));
  const logo = `data:image/svg+xml;base64,${lockup.toString("base64")}`;

  let icon: string | null = null;
  if (project.iconSrc) {
    const file = project.iconSrc.split("/").pop()!.replace(".webp", ".jpg");
    const data = await readFile(join(process.cwd(), "assets/og-icons", file));
    icon = `data:image/jpeg;base64,${data.toString("base64")}`;
  }

  const tint = project.accentColor;
  const fact = project.downloads && project.downloads !== "1+"
    ? `${project.downloads} downloads on Google Play`
    : project.statusLabel;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FAFAF7", fontFamily: "Space Grotesk", position: "relative" }}>
        <div style={{ position: "absolute", right: -160, top: -160, width: 720, height: 720, borderRadius: 720, background: tint, opacity: 0.14, display: "flex" }} />
        <div style={{ position: "absolute", right: 40, top: 60, width: 560, height: 560, borderRadius: 560, border: `2px solid ${tint}`, opacity: 0.25, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={258} height={43} alt="ShelNova Labs" />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontSize: 24, color: "#2855F5", letterSpacing: 2, textTransform: "uppercase" }}>{`Case study · ${project.primaryBadge}`}</div>
              <div style={{ fontSize: 84, lineHeight: 1, color: "#0B1020", letterSpacing: -3, marginTop: 18 }}>{project.name}</div>
              <div style={{ fontSize: 32, lineHeight: 1.3, color: "#55565F", marginTop: 22, maxWidth: 680 }}>{project.tagline}</div>
            </div>
            {icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={icon} width={240} height={240} style={{ borderRadius: 56, boxShadow: "0 30px 60px rgba(11, 16, 32,.25)" }} alt="" />
            ) : (
              <div style={{ width: 240, height: 240, borderRadius: 56, background: "#fff", color: tint, fontSize: 130, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(11, 16, 32,.18)" }}>
                {project.name.charAt(0)}
              </div>
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#55565F" }}>
            <span>{fact}</span>
            <span>shelnovalabs.com · Made in Nairobi</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Space Grotesk", data: font, style: "normal", weight: 600 }] },
  );
}
