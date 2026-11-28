import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { projects } from "@/components/portfolio/data";
import { PERSONAL_GALLERY_ASSETS, ROUTE_SEO, SITE_IDENTITY, SITE_KEYWORDS } from "@/lib/seo-config";
import { buildProjectsCatalogJsonLd, optimizeProjectImageUrl } from "@/lib/seo";

describe("SEO & GEO configuration", () => {
  it("keeps canonical brand identity as Devansh Sharma", () => {
    expect(SITE_IDENTITY.name).toBe("Devansh Sharma");
    expect(SITE_IDENTITY.homeUrl).toBe("https://devanshsharma.vercel.app/");
    expect(SITE_KEYWORDS).toContain("Devash Sharma");
    expect(SITE_KEYWORDS).toContain("VISAR Edge");
  });

  it("provides dedicated route SEO and OG images for every tab", () => {
    for (const meta of Object.values(ROUTE_SEO)) {
      expect(meta.title).toContain("Devansh Sharma");
      expect(meta.ogImage).toMatch(/^https:\/\/devanshsharma\.vercel\.app\/og\/.+\.png$/);
      expect(meta.canonical).not.toContain("?");
    }
  });

  it("indexes all 23 portfolio systems in SoftwareApplication ItemList schema", () => {
    const schema = buildProjectsCatalogJsonLd();
    expect(schema.numberOfItems).toBe(projects.length);
    expect(schema.itemListElement.length).toBe(projects.length);
  });

  it("rewrites github blob URLs to jsDelivr CDN URLs cleanly", () => {
    const sample = "https://github.com/RootDeveloperDS/CDN/blob/main/images/VISAR-EDGE-PC/visar-dashboard-v1-16.png?raw=true";
    expect(optimizeProjectImageUrl(sample)).toBe(
      "https://cdn.jsdelivr.net/gh/RootDeveloperDS/CDN@main/images/VISAR-EDGE-PC/visar-dashboard-v1-16.png",
    );
  });

  it("tracks and indexes 100% of public/me images in gallery config and sitemap.xml", () => {
    const meDir = path.join(process.cwd(), "public", "me");
    const meFiles = fs.readdirSync(meDir);
    const sitemapXml = fs.readFileSync(path.join(process.cwd(), "public", "sitemap.xml"), "utf-8");

    expect(meFiles.length).toBeGreaterThanOrEqual(5);
    for (const file of meFiles) {
      const expectedPath = `/me/${file}`;
      expect(PERSONAL_GALLERY_ASSETS.some((asset) => asset.path === expectedPath)).toBe(true);
      expect(sitemapXml).toContain(`https://devanshsharma.vercel.app${expectedPath}`);
    }
  });
});
