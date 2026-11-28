import fs from "node:fs";
import path from "node:path";
import { experience, profile, projects, socialItems, techStack } from "../src/components/portfolio/data";
import { buildProjectsCatalogJsonLd, optimizeProjectImageUrl } from "../src/lib/seo";
import {
  buildBreadcrumbJsonLd,
  OVERVIEW_ALIAS_META,
  PERSONAL_GALLERY_ASSETS,
  PORTFOLIO_FAQS,
  ROUTE_SEO,
  SITE_IDENTITY,
  SITE_KEYWORDS,
  SITE_URL,
} from "../src/lib/seo-config";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");
const DIST_INDEX = path.join(DIST_DIR, "index.html");

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildStaticRootHtml(routePath: "/" | "/overview" | "/projects" | "/experience" | "/terminal" | "/404"): string {
  const flagship = projects.filter((p) => p.flagship);
  const heading =
    routePath === "/projects"
      ? "Devansh Sharma | Systems &amp; Projects (23 AI &amp; Web Architectures)"
      : routePath === "/experience"
        ? "Devansh Sharma | Experience &amp; Technical Ecosystem"
        : routePath === "/terminal"
          ? "Devansh Sharma | Terminal Comms &amp; Verified Social Matrix"
          : routePath === "/404"
            ? "404 | Route Not Found | Devansh Sharma"
            : "Devansh Sharma | Full Stack AI Architect &amp; Creator of VISAR Edge";

  return `<div style="min-height:100vh;background:#060b12;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;padding:24px;max-width:1120px;margin:0 auto;">
      <header style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:24px;border-bottom:1px solid #1e293b;">
        <a href="/" style="color:#f8fafc;font-weight:700;font-size:18px;text-decoration:none;">Devansh Sharma</a>
        <nav aria-label="Primary Navigation" style="display:flex;gap:16px;flex-wrap:wrap;">
          <a href="/" style="color:#22d3ee;text-decoration:none;">Overview</a>
          <a href="/projects" style="color:#22d3ee;text-decoration:none;">Systems &amp; Projects</a>
          <a href="/experience" style="color:#22d3ee;text-decoration:none;">Experience</a>
          <a href="/terminal" style="color:#22d3ee;text-decoration:none;">Terminal</a>
        </nav>
      </header>
      <main style="padding-top:32px;">
        <p style="font-size:12px;letter-spacing:0.15em;text-transform:uppercase;color:#22d3ee;">${escapeHtml(profile.title)} · ${escapeHtml(SITE_IDENTITY.location.placename)}</p>
        <h1 style="font-size:36px;line-height:1.15;margin:12px 0;color:#ffffff;">${heading}</h1>
        <p style="font-size:16px;line-height:1.6;color:#cbd5e1;max-width:780px;">${escapeHtml(profile.subheadline)} ${escapeHtml(profile.about)}</p>
        <figure style="margin:24px 0;">
          <img src="/profile2.png" alt="Devansh Sharma | Applied AI Systems Architect Profile Picture" width="320" height="320" style="border-radius:16px;object-fit:cover;" />
          <figcaption style="font-size:13px;color:#94a3b8;">Devansh Sharma (RootDeveloperDS) | Creator of VISAR Edge</figcaption>
        </figure>
        <section aria-label="Devansh Sharma Official Photo &amp; Avatar Gallery">
          <h2>Devansh Sharma | Visual Gallery</h2>
          ${PERSONAL_GALLERY_ASSETS.map(
    (asset) => `<figure>
            <img src="${escapeHtml(asset.path)}" alt="${escapeHtml(asset.alt)}" width="${asset.width}" height="${asset.height}" loading="lazy" />
            <figcaption>${escapeHtml(asset.caption)}</figcaption>
          </figure>`,
  ).join("\n          ")}
        </section>
        <section aria-label="Flagship &amp; Archive Systems">
          <h2 style="font-size:24px;margin-top:32px;">Systems &amp; Projects (${projects.length})</h2>
          <ul>
            ${projects
      .map((p) => {
        const imgUrl = optimizeProjectImageUrl(p.image);
        return `<li style="margin-bottom:20px;">
              <article>
                <h3>${escapeHtml(p.name)}</h3>
                <p><strong>${escapeHtml(p.tagline)}</strong> - ${escapeHtml(p.description)}</p>
                ${p.tech ? `<p>Tech: ${escapeHtml(p.tech.join(", "))}</p>` : ""}
                ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(p.name)} Interface Preview" loading="lazy" />` : ""}
                ${p.live ? `<p><a href="${escapeHtml(p.live)}">Live: ${escapeHtml(p.live)}</a></p>` : ""}
                ${p.github ? `<p><a href="${escapeHtml(p.github)}">GitHub: ${escapeHtml(p.github)}</a></p>` : ""}
              </article>
            </li>`;
      })
      .join("\n            ")}
          </ul>
          <p>Flagship highlights: ${flagship.map((f) => escapeHtml(f.name)).join(", ")}.</p>
        </section>
        <section aria-label="Experience and Tech Stack">
          <h2>Experience | ${escapeHtml(experience.role)} (${escapeHtml(experience.period)})</h2>
          <ul>
            ${experience.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n            ")}
          </ul>
          <p>Languages: ${escapeHtml(techStack.languages.join(", "))}</p>
          <p>Frameworks: ${escapeHtml(techStack.frameworks.join(", "))}</p>
          <p>AI &amp; ML: ${escapeHtml(techStack.ai.join(", "))}</p>
        </section>
        <section aria-label="Frequently Asked Questions">
          <h2>Frequently Asked Questions</h2>
          ${PORTFOLIO_FAQS.map(
        (faq) => `<article>
            <h3>${escapeHtml(faq.question)}</h3>
            <p>${escapeHtml(faq.answer)}</p>
          </article>`,
      ).join("\n          ")}
        </section>
      </main>
      <footer style="margin-top:40px;padding-top:20px;border-top:1px solid #1e293b;">
        <p>© ${new Date().getFullYear()} Devansh Sharma (RootDeveloperDS) · Jabalpur, Madhya Pradesh, India · <a href="mailto:${SITE_IDENTITY.email}">${SITE_IDENTITY.email}</a></p>
        <ul style="display:flex;flex-wrap:wrap;gap:12px;list-style:none;padding:0;">
          ${socialItems.map((s) => `<li><a href="${escapeHtml(s.href)}">${escapeHtml(s.name)}</a></li>`).join("\n          ")}
        </ul>
      </footer>
    </div>`;
}

function replaceMetaByName(html: string, name: string, content: string): string {
  const regex = new RegExp(`(<meta\\s+[^>]*name=["']${name}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`, "i");
  if (regex.test(html)) {
    return html.replace(regex, `$1${escapeHtml(content)}$3`);
  }
  return html.replace("</head>", `  <meta name="${name}" content="${escapeHtml(content)}" />\n  </head>`);
}

function replaceMetaByProperty(html: string, property: string, content: string): string {
  const regex = new RegExp(`(<meta\\s+[^>]*property=["']${property}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`, "i");
  if (regex.test(html)) {
    return html.replace(regex, `$1${escapeHtml(content)}$3`);
  }
  return html.replace("</head>", `  <meta property="${property}" content="${escapeHtml(content)}" />\n  </head>`);
}

function replaceCanonical(html: string, canonicalUrl: string): string {
  const regex = /(<link\s+[^>]*rel=["']canonical["'][^>]*href=["'])([^"']*)(["'][^>]*>)/i;
  if (regex.test(html)) {
    return html.replace(regex, `$1${escapeHtml(canonicalUrl)}$3`);
  }
  return html.replace("</head>", `  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n  </head>`);
}

function renderRouteHtml(
  baseTemplate: string,
  options: {
    routePath: "/" | "/overview" | "/projects" | "/experience" | "/terminal" | "/404";
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    ogImageAlt: string;
    keywords: string[];
    robots?: string;
    extraScripts?: string[];
  },
): string {
  let html = baseTemplate;
  const mergedKeywords = Array.from(new Set([...options.keywords, ...SITE_KEYWORDS])).join(", ");

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(options.title)}</title>`);
  html = replaceCanonical(html, options.canonical);
  html = replaceMetaByName(html, "description", options.description);
  html = replaceMetaByName(html, "keywords", mergedKeywords);
  html = replaceMetaByName(html, "thumbnail", options.ogImage);

  if (options.robots) {
    html = replaceMetaByName(html, "robots", options.robots);
    html = replaceMetaByName(html, "googlebot", options.robots);
    html = replaceMetaByName(html, "bingbot", options.robots);
  }

  html = replaceMetaByProperty(html, "og:title", options.title);
  html = replaceMetaByProperty(html, "og:description", options.description);
  html = replaceMetaByProperty(html, "og:url", options.canonical);
  html = replaceMetaByProperty(html, "og:image", options.ogImage);
  html = replaceMetaByProperty(html, "og:image:alt", options.ogImageAlt);

  html = replaceMetaByName(html, "twitter:title", options.title);
  html = replaceMetaByName(html, "twitter:description", options.description);
  html = replaceMetaByName(html, "twitter:image", options.ogImage);
  html = replaceMetaByName(html, "twitter:image:alt", options.ogImageAlt);

  if (options.extraScripts && options.extraScripts.length > 0) {
    html = html.replace("</head>", `${options.extraScripts.join("\n")}\n  </head>`);
  }

  const staticBody = buildStaticRootHtml(options.routePath);
  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${staticBody}</div>`);

  return html;
}

function main() {
  if (!fs.existsSync(DIST_INDEX)) {
    throw new Error("dist/index.html not found. Run `vite build` before prerendering.");
  }

  const baseTemplate = fs.readFileSync(DIST_INDEX, "utf-8");

  const homeBreadcrumb = `<script id="ld-breadcrumb-schema" type="application/ld+json">${JSON.stringify(
    buildBreadcrumbJsonLd("overview"),
  )}</script>`;

  const routesToEmit = [
    {
      outFile: DIST_INDEX,
      routePath: "/" as const,
      ...ROUTE_SEO.overview,
      extraScripts: [homeBreadcrumb],
    },
    {
      outFile: path.join(DIST_DIR, "overview", "index.html"),
      routePath: "/overview" as const,
      ...OVERVIEW_ALIAS_META,
      extraScripts: [homeBreadcrumb],
    },
    {
      outFile: path.join(DIST_DIR, "projects", "index.html"),
      routePath: "/projects" as const,
      ...ROUTE_SEO.projects,
      extraScripts: [
        `<script id="ld-breadcrumb-schema" type="application/ld+json">${JSON.stringify(
          buildBreadcrumbJsonLd("projects"),
        )}</script>`,
        `<script id="ld-projects-catalog-schema" type="application/ld+json">${JSON.stringify(
          buildProjectsCatalogJsonLd(),
        )}</script>`,
      ],
    },
    {
      outFile: path.join(DIST_DIR, "experience", "index.html"),
      routePath: "/experience" as const,
      ...ROUTE_SEO.experience,
      extraScripts: [
        `<script id="ld-breadcrumb-schema" type="application/ld+json">${JSON.stringify(
          buildBreadcrumbJsonLd("experience"),
        )}</script>`,
      ],
    },
    {
      outFile: path.join(DIST_DIR, "terminal", "index.html"),
      routePath: "/terminal" as const,
      ...ROUTE_SEO.terminal,
      extraScripts: [
        `<script id="ld-breadcrumb-schema" type="application/ld+json">${JSON.stringify(
          buildBreadcrumbJsonLd("terminal"),
        )}</script>`,
      ],
    },
    {
      outFile: path.join(DIST_DIR, "404.html"),
      routePath: "/404" as const,
      title: "404 | Route Not Found | Devansh Sharma",
      description: "The requested portfolio route was not found. Return to Devansh Sharma's main hub.",
      canonical: `${SITE_URL}/`,
      ogImage: `${SITE_URL}/og/home.png`,
      ogImageAlt: "Devansh Sharma | Full Stack AI Architect",
      keywords: ["404", "Devansh Sharma"],
      robots: "noindex, follow",
      extraScripts: [],
    },
  ];

  for (const target of routesToEmit) {
    fs.mkdirSync(path.dirname(target.outFile), { recursive: true });
    const rendered = renderRouteHtml(baseTemplate, target);
    fs.writeFileSync(target.outFile, rendered, "utf-8");
    console.log(`[prerender] Wrote ${path.relative(ROOT, target.outFile)}`);
  }
}

main();
