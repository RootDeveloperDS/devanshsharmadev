import { projects, type TabId } from "@/components/portfolio/data";
import {
  buildBreadcrumbJsonLd,
  FAQ_PAGE_JSON_LD,
  ORGANIZATION_JSON_LD,
  PERSON_JSON_LD,
  PROFILE_PAGE_JSON_LD,
  ROUTE_SEO,
  SITE_IDENTITY,
  SITE_KEYWORDS,
  SITE_NAVIGATION_JSON_LD,
  SITE_URL,
  WEBSITE_JSON_LD,
  type RouteSeoMeta,
} from "./seo-config";

export { ROUTE_SEO, SITE_IDENTITY, SITE_KEYWORDS };

function setOrCreateMeta(
  selector: string,
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setOrCreateCanonical(canonicalUrl: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", canonicalUrl);
}

function upsertJsonLdScript(scriptId: string, payload: unknown) {
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function removeJsonLdScript(scriptId: string) {
  const existing = document.getElementById(scriptId);
  if (existing) existing.remove();
}

export function optimizeProjectImageUrl(url: string | undefined): string | undefined {
  if (!url) return url;
  if (url.includes("github.com") && url.includes("/blob/main/")) {
    return url
      .replace("https://github.com/", "https://cdn.jsdelivr.net/gh/")
      .replace("/blob/main/", "@main/")
      .split("?")[0];
  }
  return url;
}

export function buildProjectsCatalogJsonLd() {
  const items = projects.map((p, idx) => {
    const optimizedImage = optimizeProjectImageUrl(p.image);
    return {
      "@type": "SoftwareApplication",
      position: idx + 1,
      name: p.name,
      headline: p.tagline,
      description: p.description,
      applicationCategory: p.categories.join(", "),
      url: p.live || p.github || `${SITE_URL}/projects`,
      ...(p.github ? { codeRepository: p.github } : {}),
      ...(p.tech ? { keywords: p.tech.join(", ") } : {}),
      ...(optimizedImage
        ? {
            image: optimizedImage,
            screenshot: {
              "@type": "ImageObject",
              url: optimizedImage,
              name: `${p.name} Preview`,
              caption: `${p.name} - ${p.tagline}`,
            },
          }
        : {}),
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_IDENTITY.name,
        url: SITE_IDENTITY.homeUrl,
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Devansh Sharma Software Architectures & Systems Catalog",
    description:
      "Complete index of 23 production AI architectures, desktop systems, and developer utilities built by Devansh Sharma.",
    numberOfItems: items.length,
    itemListElement: items,
  };
}

export function buildCoreGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      WEBSITE_JSON_LD,
      ORGANIZATION_JSON_LD,
      PROFILE_PAGE_JSON_LD,
      PERSON_JSON_LD,
      SITE_NAVIGATION_JSON_LD,
      FAQ_PAGE_JSON_LD,
    ],
  };
}

export function applyRouteSEO(tab: TabId): void {
  const meta: RouteSeoMeta = ROUTE_SEO[tab] || ROUTE_SEO.overview;
  const mergedKeywords = Array.from(new Set([...meta.keywords, ...SITE_KEYWORDS])).join(", ");

  document.title = meta.title;
  setOrCreateCanonical(meta.canonical);

  setOrCreateMeta('meta[name="description"]', "name", "description", meta.description);
  setOrCreateMeta('meta[name="keywords"]', "name", "keywords", mergedKeywords);
  setOrCreateMeta('meta[name="thumbnail"]', "name", "thumbnail", meta.ogImage);

  // Open Graph
  setOrCreateMeta('meta[property="og:type"]', "property", "og:type", "website");
  setOrCreateMeta('meta[property="og:site_name"]', "property", "og:site_name", SITE_IDENTITY.name);
  setOrCreateMeta('meta[property="og:title"]', "property", "og:title", meta.title);
  setOrCreateMeta('meta[property="og:description"]', "property", "og:description", meta.description);
  setOrCreateMeta('meta[property="og:url"]', "property", "og:url", meta.canonical);
  setOrCreateMeta('meta[property="og:image"]', "property", "og:image", meta.ogImage);
  setOrCreateMeta('meta[property="og:image:alt"]', "property", "og:image:alt", meta.ogImageAlt);

  // Twitter
  setOrCreateMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
  setOrCreateMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
  setOrCreateMeta('meta[name="twitter:image"]', "name", "twitter:image", meta.ogImage);
  setOrCreateMeta('meta[name="twitter:image:alt"]', "name", "twitter:image:alt", meta.ogImageAlt);

  // Structured Data
  upsertJsonLdScript("ld-breadcrumb-schema", buildBreadcrumbJsonLd(tab));

  if (tab === "projects") {
    upsertJsonLdScript("ld-projects-catalog-schema", buildProjectsCatalogJsonLd());
  } else {
    removeJsonLdScript("ld-projects-catalog-schema");
  }
}
