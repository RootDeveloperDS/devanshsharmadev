import type { TabId } from "@/components/portfolio/data";

export const SITE_URL = "https://devanshsharma.vercel.app";

export const SITE_IDENTITY = {
  name: "Devansh Sharma",
  shortName: "Devansh Sharma",
  alternateNames: [
    "Devansh Sharma Portfolio",
    "RootDeveloperDS",
    "Root Developer DS",
    "Devansh Sharma AI Architect",
    "Devansh Sharma VISAR Edge",
    "devanshsharma.vercel.app",
  ],
  personAlternateNames: [
    "RootDeveloperDS",
    "Root Developer DS",
    "RootDeveloper",
    "Devash Sharma",
    "Devnash Sharma",
    "Devans Sharma",
    "Devansh Shrma",
    "Devansh Sarma",
    "Devanshu Sharma",
  ],
  title: "Devansh Sharma | Full Stack AI Architect & Creator of VISAR Edge",
  description:
    "Official portfolio of Devansh Sharma (RootDeveloperDS), Full Stack AI Architect & Creator of VISAR Edge. Explore 23 production AI systems, autonomous multi-agent swarms, Python async kernels, OrbitSpan, Frame My Avatar, and open-source tools.",
  url: SITE_URL,
  homeUrl: `${SITE_URL}/`,
  author: "Devansh Sharma",
  givenName: "Devansh",
  familyName: "Sharma",
  publisher: "RootDeveloperDS",
  email: "developersofroot@gmail.com",
  twitterHandle: "@devanshsha6563",
  logoUrl: `${SITE_URL}/web-app-manifest-512x512.png`,
  defaultOgImage: `${SITE_URL}/og/home.png`,
  bannerUrl: `${SITE_URL}/brand-banner.png`,
  portraitUrl: `${SITE_URL}/profile2.png`,
  location: {
    placename: "Jabalpur, Madhya Pradesh, India",
    locality: "Jabalpur",
    region: "Madhya Pradesh",
    regionCode: "IN-MP",
    country: "India",
    countryCode: "IN",
    latitude: "23.1815",
    longitude: "79.9864",
  },
  verification: {
    google: "etGIgkdFiuGhmQ934gt6GshjoEF2rt8Jvw780ZFkZGE",
    yandex: "44f5bec24a8e189d",
  },
  sameAs: [
    "https://github.com/RootDeveloperDS/devanshsharmadev",
    "https://github.com/RootDeveloperDS",
    "https://huggingface.co/RootDeveloperDS",
    "https://leetcode.com/u/DevanshSharmaDev/",
    "https://www.linkedin.com/in/devanshsharma987",
    "mailto:developersofroot@gmail.com",
    "https://rootdeveloperds.odoo.com",
    "https://visaredge.vercel.app",
    "https://framemyavatar.vercel.app",
    "https://orbitspan.vercel.app",
    "https://x.com/devanshsha6563",
    "https://t.me/developerofroot",
    "https://t.me/RootDeveloperDS",
    "https://www.instagram.com/pro_gamer_devansh",
    "https://www.reddit.com/u/RootDeveloper-DS/",
    "https://medium.com/@devanshsharma8029",
    "https://dev.to/devansh_sharma_ds",
    "https://devpost.com/devanshsharma8029",
    "https://devfolio.co/@Devansh1Sharma",
    "https://aratt.ai/user/@devansh2",
    "https://about.me/devanshsharma",
  ],
} as const;

export const SITE_KEYWORDS: string[] = [
  // Primary Name & Brand Entities
  "Devansh Sharma",
  "Devansh Sharma portfolio",
  "Devansh Sharma AI",
  "Devansh Sharma VISAR Edge",
  "Devansh Sharma Jabalpur",
  "Devansh Sharma GGITS",
  "Devansh Sharma developer",
  "Devansh Sharma Applied AI",
  "Devansh Sharma Full Stack AI Architect",
  "RootDeveloperDS",
  "Root Developer DS",
  "RootDeveloper",
  "developerofroot",
  "developersofroot",
  "devanshsharmadev",
  "DevanshSharmaDev",
  "Devansh Sharma LeetCode",
  "devanshsharma.vercel.app",
  // Common Name Misspellings & Phonetic Typo Keywords
  "Devash Sharma",
  "Devash Sharma VISAR",
  "Devash Sharma AI",
  "Devnash Sharma",
  "Devnash Sharma VISAR",
  "Devans Sharma",
  "Devansh Shrma",
  "Devansh Sarma",
  "Devansh Sharmaa",
  "Devansh Sharama",
  "Devesh Sharma VISAR",
  "Devanshu Sharma",
  "Divansh Sharma",
  "Devansh Visar",
  "Devash Visar",
  "Devansh Sharma Visar Edge",
  "Devansh Sharmaa portfolio",
  // Flagship Products & Typo Variants
  "VISAR Edge",
  "V.I.S.A.R. E.D.G.E.",
  "visar edge",
  "visar egde",
  "visar edeg",
  "visar ai",
  "visar desktop ai",
  "visar edge mobile",
  "visar intel",
  "visar agent",
  "OrbitSpan",
  "Orbit Span",
  "Frame My Avatar",
  "FrameMyAvatar",
  "frame my avtar",
  "FormEase",
  "Form Ease",
  "NetSage AI",
  "Git Uncommitted Scanner",
  "scanrepos",
  "Neon Notes",
  "VisarDevKit",
  "Viewport Detective",
  "J.A.R.V.I.S. Python AI",
  "WDC Windows Deep Cleaner",
  // Role, Architecture & Technical Stack Keywords
  "Applied AI Developer",
  "Full Stack AI Architect",
  "Cognitive Systems Engineer",
  "AI Systems Architect India",
  "Autonomous Distributed AI Operating Mesh",
  "Python Async Kernel",
  "Multi-Agent Swarms",
  "Model Context Protocol",
  "MCP Hub",
  "FAISS Vector Search",
  "SQLite FTS5",
  "openWakeWord Indian Phonetics",
  "PySide6 Desktop AI",
  "Jetpack Compose Kotlin AI",
  "React 19 TypeScript Vite",
  "Next.js 15 Full Stack",
  "TanStack Start",
  "Three.js VSOP87 Ephemeris",
  "Cisco AICTE VIP 2026",
  // Geographic & Entity Disambiguation Keywords
  "Jabalpur AI Developer",
  "Jabalpur Madhya Pradesh India",
  "Gyan Ganga Institute of Technology and Sciences",
  "GGITS AI Developer",
  "Madhya Pradesh AI Engineer",
  "India Applied AI Systems Builder",
];

export interface RouteSeoMeta {
  tab: TabId;
  path: "/" | "/overview" | "/projects" | "/experience" | "/terminal";
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  breadcrumbName: string;
  keywords: string[];
}

export const ROUTE_SEO: Record<TabId, RouteSeoMeta> = {
  overview: {
    tab: "overview",
    path: "/",
    title: "Devansh Sharma | Full Stack AI Architect & Creator of VISAR Edge",
    description:
      "Official portfolio of Devansh Sharma (RootDeveloperDS). Full Stack AI Architect and Creator of VISAR Edge, building autonomous multi-agent systems, Python async kernels, OrbitSpan, Frame My Avatar, and privacy-first web apps.",
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/og/home.png`,
    ogImageAlt: "Devansh Sharma | Full Stack AI Architect & Creator of VISAR Edge",
    breadcrumbName: "Overview",
    keywords: [
      ...SITE_KEYWORDS.slice(0, 42),
      "Devansh Sharma overview",
      "Devansh Sharma resume",
    ],
  },
  projects: {
    tab: "projects",
    path: "/projects",
    title: "Systems & Projects | Devansh Sharma | 23 AI & Engineering Builds",
    description:
      "Explore 23 production AI architectures, desktop flagships, and developer utilities by Devansh Sharma: VISAR Edge, VISAR Edge Mobile, OrbitSpan, Frame My Avatar, FormEase, Git Uncommitted Scanner, NetSage AI, and more.",
    canonical: `${SITE_URL}/projects`,
    ogImage: `${SITE_URL}/og/projects.png`,
    ogImageAlt: "Devansh Sharma Systems & Projects | 23 AI & Web Builds",
    breadcrumbName: "Systems & Projects",
    keywords: [
      "Devansh Sharma projects",
      "VISAR Edge systems",
      "OrbitSpan 3D astrophysics",
      "Frame My Avatar",
      "FormEase client side",
      "Git Uncommitted Scanner PyPI",
      "NetSage AI Cisco",
      "VISAR OpenWakeWord",
      "Devash Sharma projects",
      "RootDeveloperDS repositories",
    ],
  },
  experience: {
    tab: "experience",
    path: "/experience",
    title: "Experience & Tech Stack | Devansh Sharma | AI Systems & Open Source",
    description:
      "Work trajectory, Cisco-AICTE VIP 2026 engineering, VISAR Edge kernel architecture, and complete technology matrix of Devansh Sharma across Python, Kotlin, TypeScript, React, PySide6, MCP, and FAISS.",
    canonical: `${SITE_URL}/experience`,
    ogImage: `${SITE_URL}/og/experience.png`,
    ogImageAlt: "Devansh Sharma Experience & AI Tech Stack",
    breadcrumbName: "Experience",
    keywords: [
      "Devansh Sharma experience",
      "Devansh Sharma tech stack",
      "Devansh Sharma Cisco AICTE",
      "Devansh Sharma GGITS",
      "Python PySide6 MCP FAISS developer",
      "Applied AI Developer India",
    ],
  },
  terminal: {
    tab: "terminal",
    path: "/terminal",
    title: "Terminal & Contact | Devansh Sharma | Direct Comms & Social Matrix",
    description:
      "Connect directly with Devansh Sharma (RootDeveloperDS) via interactive terminal comms, email (developersofroot@gmail.com), GitHub, LeetCode, LinkedIn, Hugging Face, X, and Telegram.",
    canonical: `${SITE_URL}/terminal`,
    ogImage: `${SITE_URL}/og/terminal.png`,
    ogImageAlt: "Contact Devansh Sharma | Interactive Terminal Comms",
    breadcrumbName: "Terminal",
    keywords: [
      "Contact Devansh Sharma",
      "Devansh Sharma email",
      "developersofroot@gmail.com",
      "Devansh Sharma LinkedIn",
      "Devansh Sharma GitHub",
      "Devansh Sharma LeetCode",
      "RootDeveloperDS contact",
    ],
  },
};

export const OVERVIEW_ALIAS_META: Omit<RouteSeoMeta, "tab" | "path"> & { path: "/overview" } = {
  path: "/overview",
  title: "Overview | Devansh Sharma | Full Stack AI Architect & Creator of VISAR Edge",
  description:
    "Overview of Devansh Sharma (RootDeveloperDS), Applied AI Systems Architect from Jabalpur, India. Creator of VISAR Edge, OrbitSpan, and Frame My Avatar.",
  canonical: `${SITE_URL}/`,
  ogImage: `${SITE_URL}/og/overview.png`,
  ogImageAlt: "Devansh Sharma Overview | Applied AI Systems Architect",
  breadcrumbName: "Overview",
  keywords: ROUTE_SEO.overview.keywords,
};

export interface OgCardSpec {
  key: "home" | "overview" | "projects" | "experience" | "terminal";
  outputPath: string;
  badge: string;
  headline: string;
  accent: string;
  subline: string;
  alt: string;
}

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CARDS: Record<OgCardSpec["key"], OgCardSpec> = {
  home: {
    key: "home",
    outputPath: "/og/home.png",
    badge: "Portfolio · VISAR Edge",
    headline: "Building AI Systems",
    accent: "That Evolve.",
    subline: "Full Stack AI Architect · Creator of VISAR Edge",
    alt: "Devansh Sharma | Building AI Systems That Evolve",
  },
  overview: {
    key: "overview",
    outputPath: "/og/overview.png",
    badge: "01 · Overview",
    headline: "Applied AI Architect",
    accent: "System-Wide Intelligence.",
    subline: "Python Async Kernels · Multi-Agent Swarms · Web & Mobile",
    alt: "Devansh Sharma Overview | Applied AI Architect",
  },
  projects: {
    key: "projects",
    outputPath: "/og/projects.png",
    badge: "02 · Systems",
    headline: "23 Production AI &",
    accent: "Web Architectures.",
    subline: "VISAR Edge · OrbitSpan · Frame My Avatar · FormEase",
    alt: "Devansh Sharma Projects | 23 Production AI & Web Architectures",
  },
  experience: {
    key: "experience",
    outputPath: "/og/experience.png",
    badge: "03 · Experience",
    headline: "Applied AI Stack &",
    accent: "Open Source Systems.",
    subline: "Python · Kotlin · TypeScript · MCP · FAISS · React 19",
    alt: "Devansh Sharma Experience & Technical Ecosystem",
  },
  terminal: {
    key: "terminal",
    outputPath: "/og/terminal.png",
    badge: "04 · Comms",
    headline: "Open a Direct",
    accent: "Operator Channel.",
    subline: "developersofroot@gmail.com · @RootDeveloperDS",
    alt: "Devansh Sharma Terminal Comms & Direct Contact",
  },
};

export interface GalleryAsset {
  path: string;
  name: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  encodingFormat: "image/png" | "image/jpeg" | "image/webp" | "image/svg+xml";
}

export const PERSONAL_GALLERY_ASSETS: GalleryAsset[] = [
  {
    path: "/profile2.png",
    name: "Devansh Sharma | Applied AI Systems Architect Portrait",
    alt: "Devansh Sharma | Applied AI Systems Developer Profile Picture",
    caption: "Devansh Sharma (RootDeveloperDS) | Full Stack AI Architect & Creator of VISAR Edge",
    width: 1695,
    height: 1695,
    encodingFormat: "image/png",
  },
  {
    path: "/brand-banner.png",
    name: "Devansh Sharma | Brand Banner",
    alt: "Devansh Sharma Brand Banner | Applied AI, Innovation, Development",
    caption: "Devansh Sharma official DS brand monogram and banner",
    width: 1408,
    height: 768,
    encodingFormat: "image/png",
  },
  {
    path: "/profile.png",
    name: "Devansh Sharma | Futuristic Armor Concept Avatar",
    alt: "Devansh Sharma Futuristic Iron Man Armor Concept Avatar",
    caption: "Devansh Sharma sci-fi holographic armor concept portrait",
    width: 848,
    height: 848,
    encodingFormat: "image/png",
  },
  {
    path: "/me/devansh-sharma-hud-city-portrait.png",
    name: "Devansh Sharma | City Holographic HUD Portrait",
    alt: "Devansh Sharma | Applied AI Architect City Street Holographic HUD Portrait",
    caption: "Devansh Sharma portrait with futuristic Stark-style holographic HUD city overlay",
    width: 1536,
    height: 2048,
    encodingFormat: "image/png",
  },
  {
    path: "/me/devansh-sharma-creator-dev-visar-edge-avatar.png",
    name: "Devansh Sharma | Creator Dev VISAR Edge Framed Avatar",
    alt: "Devansh Sharma | Creator Dev VISAR Edge Circular Framed Avatar with Python and GitHub Badges",
    caption: "Circular framed avatar of Devansh Sharma featuring CREATOR • DEV • VISAR EDGE ring, Python and GitHub badges",
    width: 1080,
    height: 1080,
    encodingFormat: "image/png",
  },
  {
    path: "/me/devansh-sharma-iron-man-hud-portrait.png",
    name: "Devansh Sharma | Iron Man HUD Portrait",
    alt: "Devansh Sharma | Futuristic Iron Man Armor and Holographic HUD Portrait",
    caption: "Devansh Sharma futuristic Iron Man armor portrait with holographic UI telemetry",
    width: 847,
    height: 1264,
    encodingFormat: "image/png",
  },
  {
    path: "/me/devansh-sharma-green-ink-sketch-portrait.jpg",
    name: "Devansh Sharma | Green Ink Pen Sketch Portrait",
    alt: "Devansh Sharma | Hand-Drawn Green Fineliner Pen Cross-Hatching Portrait Sketch",
    caption: "Detailed green fineliner ink cross-hatching portrait sketch of Devansh Sharma",
    width: 1470,
    height: 1470,
    encodingFormat: "image/jpeg",
  },
  {
    path: "/me/devansh-sharma-anime-ghibli-portrait.png",
    name: "Devansh Sharma | Anime Ghibli Style Portrait",
    alt: "Devansh Sharma | Studio Ghibli Anime Style Portrait Illustration",
    caption: "Anime-style illustrated portrait of Devansh Sharma",
    width: 1024,
    height: 1024,
    encodingFormat: "image/png",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "Who is Devansh Sharma (RootDeveloperDS)?",
    answer:
      "Devansh Sharma, known online as RootDeveloperDS, is an Applied AI Developer and Full Stack AI Architect based in Jabalpur, Madhya Pradesh, India. He is the creator and founder of VISAR Edge, OrbitSpan, Frame My Avatar, FormEase, and 20+ open-source AI and web systems.",
  },
  {
    question: "What is VISAR Edge created by Devansh Sharma?",
    answer:
      "VISAR Edge (Virtual Interface System for Assistance & Response) is an autonomous, local-first distributed AI operating mesh and desktop companion for Windows engineered by Devansh Sharma. It features a pure Python asynchronous kernel, multi-agent swarms, 5-tier holographic memory (FAISS and SQLite FTS5), Model Context Protocol (MCP) hub, and two-tier human-in-the-loop safety gates.",
  },
  {
    question: "What projects has Devansh Sharma built?",
    answer:
      "Devansh Sharma has built 23 systems including VISAR Edge, VISAR Edge Mobile (Kotlin/Jetpack Compose), OrbitSpan (3D VSOP87 astrophysics engine), Frame My Avatar (client-side curved text profile ring studio), FormEase (zero-upload exam photo formatter), Git Uncommitted Scanner (PyPI CLI/TUI), NetSage AI (Cisco-AICTE VIP 2026), VISAR Wake Word Model on Hugging Face, Neon Notes, and VisarDevKit.",
  },
  {
    question: "How can I contact or collaborate with Devansh Sharma?",
    answer:
      "You can contact Devansh Sharma via email at developersofroot@gmail.com, through the interactive Terminal Comms page at https://devanshsharma.vercel.app/terminal, on LinkedIn (linkedin.com/in/devanshsharma987), GitHub (github.com/RootDeveloperDS), or Telegram (@developerofroot).",
  },
  {
    question: "Is Devansh Sharma's portfolio codebase open source?",
    answer:
      "Yes. Devansh Sharma's portfolio is 100% open source under the MIT License at https://github.com/RootDeveloperDS/devanshsharmadev, built with React 18, Vite, TypeScript, Tailwind CSS, and Framer Motion.",
  },
];

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_IDENTITY.name,
  alternateName: SITE_IDENTITY.alternateNames,
  description: SITE_IDENTITY.description,
  inLanguage: "en",
  image: SITE_IDENTITY.defaultOgImage,
  author: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_IDENTITY.name,
  },
  publisher: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_IDENTITY.publisher,
  },
};

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_IDENTITY.publisher,
  alternateName: ["Root Developer DS", "Devansh Sharma"],
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: SITE_IDENTITY.logoUrl,
    width: 512,
    height: 512,
  },
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_IDENTITY.name,
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: SITE_IDENTITY.email,
    contactType: "developer inquiries",
  },
  sameAs: SITE_IDENTITY.sameAs,
};

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_IDENTITY.name,
  givenName: SITE_IDENTITY.givenName,
  familyName: SITE_IDENTITY.familyName,
  alternateName: SITE_IDENTITY.personAlternateNames,
  jobTitle: "Full Stack AI Architect & Founder of VISAR Edge",
  description:
    "Applied AI developer and cognitive systems engineer based in Jabalpur, India. Creator of VISAR Edge, OrbitSpan, Frame My Avatar, FormEase, and 23 production AI and web architectures.",
  url: `${SITE_URL}/`,
  email: `mailto:${SITE_IDENTITY.email}`,
  image: PERSONAL_GALLERY_ASSETS.map((asset) => ({
    "@type": "ImageObject",
    url: `${SITE_URL}${asset.path}`,
    name: asset.name,
    caption: asset.caption,
    width: asset.width,
    height: asset.height,
    encodingFormat: asset.encodingFormat,
  })),
  nationality: {
    "@type": "Country",
    name: "India",
  },
  homeLocation: {
    "@type": "Place",
    name: SITE_IDENTITY.location.placename,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_IDENTITY.location.locality,
      addressRegion: SITE_IDENTITY.location.region,
      addressCountry: SITE_IDENTITY.location.countryCode,
    },
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Gyan Ganga Institute of Technology and Sciences (GGITS)",
    url: "https://ggits.org",
  },
  worksFor: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_IDENTITY.publisher,
    url: "https://rootdeveloperds.odoo.com",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "Applied AI Systems Architect",
    description:
      "Designing autonomous multi-agent AI operating environments, Python async kernels, local vector memory, and full-stack web applications.",
  },
  knowsLanguage: ["English", "Hindi"],
  sameAs: SITE_IDENTITY.sameAs,
  knowsAbout: [
    "Applied AI",
    "Autonomous Multi-Agent Swarms",
    "VISAR Edge",
    "Model Context Protocol (MCP)",
    "Python",
    "Kotlin",
    "TypeScript",
    "PySide6",
    "Jetpack Compose",
    "FastAPI",
    "FAISS Vector Search",
    "SQLite FTS5",
    "React",
    "Next.js",
    "TanStack Start",
    "Three.js",
    "openWakeWord",
    "Cognitive Systems",
  ],
  mainEntityOfPage: {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
  },
};

export const PROFILE_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: `${SITE_URL}/`,
  name: SITE_IDENTITY.title,
  description: SITE_IDENTITY.description,
  inLanguage: "en",
  dateCreated: "2025-01-15T00:00:00+05:30",
  dateModified: new Date().toISOString().split("T")[0],
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  mainEntity: {
    "@id": `${SITE_URL}/#person`,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: SITE_IDENTITY.defaultOgImage,
    width: 1200,
    height: 630,
  },
};

export const SITE_NAVIGATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Devansh Sharma Portfolio Navigation",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "Overview",
      description: "Identity, bio, status telemetry, and hero summary of Devansh Sharma",
      url: `${SITE_URL}/`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Systems & Projects",
      description: "23 production AI architectures, desktop flagships, and web tools",
      url: `${SITE_URL}/projects`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Experience & Tech Stack",
      description: "Applied AI development trajectory, Cisco-AICTE VIP, and full tech stack",
      url: `${SITE_URL}/experience`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Terminal & Contact",
      description: "Interactive operator comms terminal and 19 verified network channels",
      url: `${SITE_URL}/terminal`,
    },
  ],
};

export const FAQ_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: PORTFOLIO_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function buildBreadcrumbJsonLd(tab: TabId) {
  const meta = ROUTE_SEO[tab] || ROUTE_SEO.overview;
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Devansh Sharma",
      item: `${SITE_URL}/`,
    },
  ];

  if (tab !== "overview") {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: meta.breadcrumbName,
      item: meta.canonical,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}
