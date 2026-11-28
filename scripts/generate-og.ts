import fs from "node:fs";
import path from "node:path";
import React from "react";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { OG_CARDS, OG_IMAGE_SIZE, type OgCardSpec } from "../src/lib/seo-config";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const FONTS_DIR = path.join(ROOT, "scripts", "fonts");

function getShortVersion(): string {
  const pkgPath = path.join(ROOT, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as { version?: string };
  const parts = (pkg.version || "12.8.2").replace(/^[vV]+/, "").split(".");
  return `v${parts.slice(0, 2).join(".")}`;
}

function toDataUri(fullPath: string): string {
  const buf = fs.readFileSync(fullPath);
  const ext = path.extname(fullPath).toLowerCase();
  const mime =
    ext === ".jpg" || ext === ".jpeg"
      ? "image/jpeg"
      : ext === ".webp"
        ? "image/webp"
        : "image/png";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

function loadFonts() {
  return [
    {
      name: "Inter",
      data: fs.readFileSync(path.join(FONTS_DIR, "Inter-Medium.ttf")),
      weight: 500 as const,
      style: "normal" as const,
    },
    {
      name: "Inter",
      data: fs.readFileSync(path.join(FONTS_DIR, "Inter-SemiBold.ttf")),
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Inter",
      data: fs.readFileSync(path.join(FONTS_DIR, "Inter-Bold.ttf")),
      weight: 700 as const,
      style: "normal" as const,
    },
  ];
}

function buildOgElement(
  spec: OgCardSpec,
  versionLabel: string,
  dsIconUri: string,
  portraitUri: string,
) {
  const badgeText = spec.key === "home" ? `${versionLabel} · AI Architect` : spec.badge;

  return React.createElement(
    "div",
    {
      style: {
        width: OG_IMAGE_SIZE.width,
        height: OG_IMAGE_SIZE.height,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#060B12",
        fontFamily: "Inter",
        color: "#F8FAFC",
      },
    },
    // Ambient atmospheric cyan glow on right
    React.createElement("div", {
      style: {
        position: "absolute",
        top: -80,
        right: -40,
        width: 680,
        height: 680,
        borderRadius: 9999,
        display: "flex",
        background:
          "radial-gradient(circle, rgba(34, 211, 238, 0.20) 0%, rgba(14, 165, 233, 0.06) 52%, rgba(6, 11, 18, 0) 75%)",
      },
    }),
    // Ambient bottom-left glow
    React.createElement("div", {
      style: {
        position: "absolute",
        bottom: -180,
        left: -120,
        width: 520,
        height: 520,
        borderRadius: 9999,
        display: "flex",
        background:
          "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(6, 11, 18, 0) 72%)",
      },
    }),
    // Left Column: Brand Lockup + Highway Billboard Headline + Domain Anchor
    React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: 52,
          left: 64,
          width: 656,
          height: 526,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 10,
        },
      },
      // Top Lockup Row
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 14,
          },
        },
        React.createElement("img", {
          src: dsIconUri,
          width: 46,
          height: 46,
          style: {
            width: 46,
            height: 46,
            borderRadius: 12,
            border: "1px solid rgba(34, 211, 238, 0.45)",
          },
        }),
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "baseline",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#F1F5F9",
            },
          },
          React.createElement("span", null, "Devansh"),
          React.createElement("span", { style: { color: "#22D3EE", marginLeft: 8 } }, "Sharma"),
        ),
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              marginLeft: 6,
              paddingTop: 6,
              paddingRight: 14,
              paddingBottom: 6,
              paddingLeft: 14,
              borderRadius: 9999,
              border: "1px solid rgba(34, 211, 238, 0.35)",
              backgroundColor: "rgba(8, 51, 68, 0.72)",
              color: "#A5F3FC",
              fontSize: 16,
              fontWeight: 600,
            },
          },
          badgeText,
        ),
      ),
      // Center Billboard Headline
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: 18,
          },
        },
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
            },
          },
          React.createElement("span", null, spec.headline),
          React.createElement("span", { style: { color: "#22D3EE", marginTop: 4 } }, spec.accent),
        ),
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              color: "rgba(203, 213, 225, 0.88)",
              letterSpacing: "-0.01em",
            },
          },
          spec.subline,
        ),
      ),
      // Bottom Domain Anchor
      React.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10,
          },
        },
        React.createElement("div", {
          style: {
            width: 10,
            height: 10,
            borderRadius: 9999,
            backgroundColor: "#22D3EE",
            display: "flex",
          },
        }),
        React.createElement(
          "span",
          {
            style: {
              fontSize: 20,
              fontWeight: 600,
              color: "rgba(165, 243, 252, 0.92)",
            },
          },
          "devanshsharma.vercel.app",
        ),
      ),
    ),
    // Right Showcase Card: Framed Portrait + Role Pill
    React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: 52,
          right: 56,
          width: 390,
          height: 526,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 20,
          paddingRight: 20,
          paddingBottom: 20,
          paddingLeft: 20,
          borderRadius: 28,
          border: "1px solid rgba(34, 211, 238, 0.35)",
          backgroundColor: "rgba(10, 18, 30, 0.90)",
          zIndex: 10,
        },
      },
      React.createElement("img", {
        src: portraitUri,
        width: 348,
        height: 394,
        style: {
          width: 348,
          height: 394,
          borderRadius: 20,
          objectFit: "cover",
          border: "1px solid rgba(34, 211, 238, 0.3)",
        },
      }),
      React.createElement(
        "div",
        {
          style: {
            width: 348,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            paddingTop: 12,
            paddingRight: 16,
            paddingBottom: 12,
            paddingLeft: 16,
            borderRadius: 16,
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            border: "1px solid rgba(34, 211, 238, 0.22)",
          },
        },
        React.createElement(
          "span",
          {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: "#F8FAFC",
            },
          },
          "Devansh Sharma",
        ),
        React.createElement(
          "span",
          {
            style: {
              fontSize: 14,
              fontWeight: 500,
              color: "#67E8F9",
            },
          },
          "Creator of VISAR Edge · Jabalpur, India",
        ),
      ),
    ),
  );
}

async function main() {
  console.log("Generating dynamic OpenGraph cards...");
  const ogDir = path.join(PUBLIC_DIR, "og");
  fs.mkdirSync(ogDir, { recursive: true });

  const fonts = loadFonts();
  const versionLabel = getShortVersion();

  const iconCandidate = path.join(PUBLIC_DIR, "web-app-manifest-192x192.png");
  const dsIconUri = toDataUri(
    fs.existsSync(iconCandidate) ? iconCandidate : path.join(PUBLIC_DIR, "brand-banner.png"),
  );
  const portraitUri = toDataUri(path.join(PUBLIC_DIR, "profile2.png"));

  for (const spec of Object.values(OG_CARDS)) {
    const element = buildOgElement(spec, versionLabel, dsIconUri, portraitUri);
    const svg = await satori(element, {
      width: OG_IMAGE_SIZE.width,
      height: OG_IMAGE_SIZE.height,
      fonts,
    });
    const resvg = new Resvg(svg, {
      fitTo: { mode: "width", value: OG_IMAGE_SIZE.width },
    });
    const pngBuffer = resvg.render().asPng();
    const outFile = path.join(PUBLIC_DIR, spec.outputPath.replace(/^\/+/, ""));
    fs.writeFileSync(outFile, pngBuffer);
    console.log(`  -> ${spec.outputPath} (${Math.round(pngBuffer.length / 1024)} KB)`);
  }

  console.log("Generated all OpenGraph PNGs cleanly.");
}

main().catch((err) => {
  console.error("Failed to generate OpenGraph PNGs:", err);
  process.exit(1);
});
