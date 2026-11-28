import fs from "node:fs";
import path from "node:path";
import { projects } from "../src/components/portfolio/data";
import { optimizeProjectImageUrl } from "../src/lib/seo";
import { PERSONAL_GALLERY_ASSETS, SITE_URL } from "../src/lib/seo-config";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const DIST_DIR = path.join(ROOT, "dist");

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg"]);

const EXTERNAL_BRAND_ASSETS = [
  "https://cdn.jsdelivr.net/gh/RootDeveloperDS/CDN@main/logos/visar-edge-v1.png",
  "https://raw.githubusercontent.com/RootDeveloperDS/RootDeveloperDS/output/github-contribution-grid-snake-dark.svg",
  "https://raw.githubusercontent.com/RootDeveloperDS/RootDeveloperDS/output/github-contribution-grid-snake.svg",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(assetPathOrUrl: string): string {
  if (assetPathOrUrl.startsWith("http://") || assetPathOrUrl.startsWith("https://")) {
    return assetPathOrUrl;
  }
  const normalized = assetPathOrUrl.startsWith("/") ? assetPathOrUrl : `/${assetPathOrUrl}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}

function collectPublicImages(dir: string, baseDir = dir): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectPublicImages(fullPath, baseDir));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        const rel = `/${path.relative(baseDir, fullPath).replace(/\\/g, "/")}`;
        results.push(rel);
      }
    }
  }
  return results;
}

function getLatestMtimeMs(paths: string[]): number {
  let latest = 0;
  for (const targetPath of paths) {
    if (!fs.existsSync(targetPath)) continue;
    const stat = fs.statSync(targetPath);
    if (stat.isFile()) {
      latest = Math.max(latest, stat.mtimeMs);
    } else {
      for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        latest = Math.max(latest, getLatestMtimeMs([path.join(targetPath, entry.name)]));
      }
    }
  }
  return latest;
}

export function sanitizeRoutes<T extends { path: string }>(routeList: T[]): T[] {
  return routeList.filter((route) => {
    if (route.path.includes("?") || route.path.includes("&") || route.path.includes("#")) {
      console.warn(`[sitemap] Excluding parameterized or invalid route: ${route.path}`);
      return false;
    }
    return true;
  });
}

export function generateSitemapXml(): { xml: string; routeCount: number; imageCount: number } {
  const allPublicImages = collectPublicImages(PUBLIC_DIR);
  const publicSet = new Set(allPublicImages);

  // Layer 2: Harvest all project images from data.ts
  const allProjectImages = projects
    .map((p) => optimizeProjectImageUrl(p.image))
    .filter((url): url is string => Boolean(url));

  const flagshipProjectImages = projects
    .filter((p) => p.flagship && p.image)
    .map((p) => optimizeProjectImageUrl(p.image))
    .filter((url): url is string => Boolean(url));

  const personalGalleryPaths = PERSONAL_GALLERY_ASSETS.map((asset) => asset.path);

  // Unmapped non-icon public images automatically attach to "/"
  const explicitLocalImages = new Set([
    "/og/home.png",
    "/og/overview.png",
    "/og/projects.png",
    "/og/experience.png",
    "/og/terminal.png",
    ...personalGalleryPaths,
    "/web-app-manifest-512x512.png",
  ]);

  const unmappedPublicImages = allPublicImages.filter(
    (img) =>
      !explicitLocalImages.has(img) &&
      !img.startsWith("/favicon-") &&
      !img.startsWith("/apple-touch-icon") &&
      !img.startsWith("/web-app-manifest-192"),
  );

  const routeDefs = sanitizeRoutes([
    {
      path: "/",
      priority: "1.0",
      changefreq: "daily",
      watch: [
        path.join(ROOT, "index.html"),
        path.join(ROOT, "src", "components", "portfolio", "OverviewTab.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "data.ts"),
        path.join(ROOT, "src", "lib", "seo-config.ts"),
      ],
      images: [
        "/og/home.png",
        ...personalGalleryPaths,
        "/web-app-manifest-512x512.png",
        ...unmappedPublicImages,
        ...flagshipProjectImages,
        ...EXTERNAL_BRAND_ASSETS,
      ],
    },
    {
      path: "/overview",
      priority: "0.9",
      changefreq: "daily",
      watch: [
        path.join(ROOT, "src", "components", "portfolio", "OverviewTab.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "data.ts"),
      ],
      images: ["/og/overview.png", ...personalGalleryPaths],
    },
    {
      path: "/projects",
      priority: "0.9",
      changefreq: "daily",
      watch: [
        path.join(ROOT, "src", "components", "portfolio", "ProjectsTab.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "AccordionMatrix.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "data.ts"),
      ],
      images: ["/og/projects.png", ...allProjectImages],
    },
    {
      path: "/experience",
      priority: "0.8",
      changefreq: "daily",
      watch: [
        path.join(ROOT, "src", "components", "portfolio", "ExperienceTab.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "data.ts"),
      ],
      images: ["/og/experience.png", "/profile2.png", "/brand-banner.png"],
    },
    {
      path: "/terminal",
      priority: "0.8",
      changefreq: "daily",
      watch: [
        path.join(ROOT, "src", "components", "portfolio", "TerminalTab.tsx"),
        path.join(ROOT, "src", "components", "portfolio", "data.ts"),
      ],
      images: ["/og/terminal.png", "/brand-banner.png"],
    },
  ]);

  let totalImages = 0;

  const urlsXml = routeDefs
    .map((route) => {
      const mtimeMs = getLatestMtimeMs(route.watch);
      const lastmod = new Date(mtimeMs || Date.now()).toISOString().split("T")[0];

      const resolvedImages = Array.from(
        new Set(
          route.images.filter((img) =>
            img.startsWith("http://") || img.startsWith("https://") ? true : publicSet.has(img),
          ),
        ),
      );
      totalImages += resolvedImages.length;

      const imageNodes = resolvedImages
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(img))}</image:loc>
    </image:image>`,
        )
        .join("\n");

      return `  <url>
    <loc>${escapeXml(`${SITE_URL}${route.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${imageNodes ? `\n${imageNodes}` : ""}
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml}
</urlset>
`;

  return { xml, routeCount: routeDefs.length, imageCount: totalImages };
}

export function buildSitemap() {
  const { xml, routeCount, imageCount } = generateSitemapXml();

  if (fs.existsSync(PUBLIC_DIR)) {
    const destPublic = path.join(PUBLIC_DIR, "sitemap.xml");
    fs.writeFileSync(destPublic, xml, "utf-8");
  }

  if (fs.existsSync(DIST_DIR)) {
    const destDist = path.join(DIST_DIR, "sitemap.xml");
    fs.writeFileSync(destDist, xml, "utf-8");
  }

  console.log(
    `[sitemap] Generated Google Image XML sitemap with ${routeCount} routes and ${imageCount} image entries.`,
  );
}

buildSitemap();
