// Centralized portfolio data. Adapt content here, never hardcode in components.

export const profile = {
  name: "Devansh Sharma",
  title: "Applied AI Systems Architect",
  subtitle: "Full Stack AI Architect / Creator of VISAR Edge",
  headline: "Building Cognitive Systems That Evolve.",
  subheadline:
    "I am Devansh Sharma, a Full Stack AI Architect. I turn AI from a simple tool into an interactive, system-wide cognitive layer. Creator of VISAR Edge.",
  about:
    "Cognitive Systems Engineer focused on applied AI and intelligent architectures. Strong capability in integrating LLMs, vision cores, and voice engines into high-performance, user-facing products with a strict focus on modularity, zero-idle telemetry, and production-level deployments.",
  philosophy: "If it can think, it can evolve.",
  resumeUrl: "/My Resume Latest 3.pdf",
  profileImage: "/profile2.png",
  status: {
    state: "ONLINE",
    location: "REMOTE",
    building: "VISAR EDGE",
  },
} as const;

export const socials = {
  email: "developersofroot@gmail.com",
  website: "https://rootdeveloperds.odoo.com",
  portfolio: "https://devanshsharma.vercel.app",
  portfolioRepo: "https://github.com/RootDeveloperDS/devanshsharmadev",
  github: "https://github.com/RootDeveloperDS",
  linkedin: "https://www.linkedin.com/in/devanshsharma987",
  x: "https://x.com/devanshsha6563",
  instagram: "https://www.instagram.com/pro_gamer_devansh",
  telegram: "https://t.me/developerofroot",
  telegramPersonal: "https://t.me/RootDeveloperDS",
  huggingface: "https://huggingface.co/RootDeveloperDS",
  leetcode: "https://leetcode.com/u/DevanshSharmaDev/",
  devpost: "https://devpost.com/devanshsharma8029",
  devfolio: "https://devfolio.co/@Devansh1Sharma",
  medium: "https://medium.com/@devanshsharma8029",
  devto: "https://dev.to/devansh_sharma_ds",
  arratai: "https://aratt.ai/user/@devansh2",
  reddit: "https://www.reddit.com/u/RootDeveloper-DS/",
  aboutme: "https://about.me/devanshsharma",
} as const;

export interface SocialItem {
  id: string;
  name: string;
  category: "Code & AI" | "Professional" | "Social & Chat" | "Writing & Dev" | "Bio & Portfolios";
  href: string;
  iconName: string;
  description: string;
  featured?: boolean;
  isRepo?: boolean;
}

export const socialItems: SocialItem[] = [
  {
    id: "portfolio-repo",
    name: "Portfolio Source Code",
    category: "Code & AI",
    href: "https://github.com/RootDeveloperDS/devanshsharmadev",
    iconName: "FolderGit2",
    description: "Open-source codebase of this website",
    featured: true,
    isRepo: true,
  },
  {
    id: "github",
    name: "GitHub",
    category: "Code & AI",
    href: "https://github.com/RootDeveloperDS",
    iconName: "Github",
    description: "Open-source repositories & AI engines",
    featured: true,
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    category: "Code & AI",
    href: "https://huggingface.co/RootDeveloperDS",
    iconName: "BrainCircuit",
    description: "AI Models, datasets & neural spaces",
    featured: true,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    category: "Code & AI",
    href: "https://leetcode.com/u/DevanshSharmaDev/",
    iconName: "Terminal",
    description: "Algorithms, DSA & problem solving",
    featured: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    category: "Professional",
    href: "https://www.linkedin.com/in/devanshsharma987",
    iconName: "Linkedin",
    description: "Professional updates & network",
    featured: true,
  },
  {
    id: "email",
    name: "Email",
    category: "Professional",
    href: "mailto:developersofroot@gmail.com",
    iconName: "Mail",
    description: "developersofroot@gmail.com",
    featured: true,
  },
  {
    id: "website",
    name: "Business Website",
    category: "Professional",
    href: "https://rootdeveloperds.odoo.com",
    iconName: "Globe",
    description: "Root Developer DS Official Platform",
    featured: true,
  },
  {
    id: "x",
    name: "X / Twitter",
    category: "Social & Chat",
    href: "https://x.com/devanshsha6563",
    iconName: "Twitter",
    description: "AI tech thoughts & build logs",
    featured: true,
  },
  {
    id: "telegram",
    name: "Telegram Channel",
    category: "Social & Chat",
    href: "https://t.me/developerofroot",
    iconName: "Send",
    description: "Official updates & announcement hub",
    featured: true,
  },
  {
    id: "telegram-personal",
    name: "Personal Telegram",
    category: "Social & Chat",
    href: "https://t.me/RootDeveloperDS",
    iconName: "MessageSquare",
    description: "Direct 1-on-1 contact line",
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "Social & Chat",
    href: "https://www.instagram.com/pro_gamer_devansh",
    iconName: "Instagram",
    description: "@pro_gamer_devansh",
  },
  {
    id: "reddit",
    name: "Reddit",
    category: "Social & Chat",
    href: "https://www.reddit.com/u/RootDeveloper-DS/",
    iconName: "MessageCircle",
    description: "u/RootDeveloper-DS",
  },
  {
    id: "medium",
    name: "Medium",
    category: "Writing & Dev",
    href: "https://medium.com/@devanshsharma8029",
    iconName: "FileText",
    description: "Deep tech articles & architectural posts",
    featured: true,
  },
  {
    id: "devto",
    name: "Dev.to",
    category: "Writing & Dev",
    href: "https://dev.to/devansh_sharma_ds",
    iconName: "Code2",
    description: "Developer articles & tutorials",
    featured: true,
  },
  {
    id: "devpost",
    name: "Devpost",
    category: "Bio & Portfolios",
    href: "https://devpost.com/devanshsharma8029",
    iconName: "Trophy",
    description: "Hackathon project submissions",
    featured: true,
  },
  {
    id: "devfolio",
    name: "Devfolio",
    category: "Bio & Portfolios",
    href: "https://devfolio.co/@Devansh1Sharma",
    iconName: "Layers",
    description: "Hackathon developer portfolio",
  },
  {
    id: "arratai",
    name: "Arratai",
    category: "Bio & Portfolios",
    href: "https://aratt.ai/user/@devansh2",
    iconName: "Sparkles",
    description: "@devansh2 on Arratai",
  },
  {
    id: "aboutme",
    name: "About.me",
    category: "Bio & Portfolios",
    href: "https://about.me/devanshsharma",
    iconName: "User",
    description: "Personal bio page",
  },
];

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  github?: string;
  live?: string;
  status?: string;
  span: "lg" | "wide" | "tall" | "sm" | "mobile";
  categories: (
    | "fullstack"     // Apps with Front + Back + DB (Neon Notes)
    | "frontend"      // UI, Landing Pages, single-page sites
    | "desktop"       // Native OS or cross-platform systems (WDC)
    | "mobile"        // Android/iOS builds and APKs
    | "api"           // FastAPI/Flask backend services & microservices
    | "ai-core"       // ML models, datathons, raw predictive engines
    | "automation"    // Python cron jobs, file handlers, scrapers
    | "dev-tool"      // Debuggers (Viewport Detective), reverse-engineering utilities
  )[];
  /** Optional tech stack tags for the accordion matrix */
  tech?: string[];
  /** Optional preview image URL for the expanded accordion payload */
  image?: string;
  /** Set to true to feature this project in the top Flagship Bento Grid */
  flagship?: boolean;
}

export const projects: Project[] = [
  // ---------------------------------------------------------
  // ZONE 1: THE FLAGSHIPS (Core AI Ecosystem)
  // ---------------------------------------------------------
  {
    id: "visar-edge",
    name: "V.I.S.A.R. E.D.G.E.",
    tagline: "Autonomous Distributed AI Operating Mesh • Beta Soon",
    description:
      "An autonomous, distributed AI operating mesh engineered directly for local desktop hardware. Powered by a pure Python asynchronous kernel featuring a 10.2µs Synapse IPC event bus, dynamic multi-agent swarms (4.82ms turnaround), quad cognitive brain modes (AUTO, FAST, AGENTIC, SUPERVISOR), a 6-sense nervous system, 5-tier holographic memory, and unlimited Model Context Protocol (MCP) tool integration with two-tier human-in-the-loop safety gates.",
    live: "https://visaredge.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/VISAR-EDGE-V1.0/",
    status: "BETA SOON",
    span: "lg",
    categories: ["ai-core", "desktop", "fullstack"],
    flagship: true,
    tech: ["Python Async Kernel", "PySide6", "Multi-Agent Swarms", "MCP Hub", "FAISS / SQLite FTS5"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/VISAR-EDGE-PC/visar-dashboard-v1-16.png?raw=true",
  },
  {
    id: "visar-edge-mobile",
    name: "V.I.S.A.R. Edge Mobile",
    status: "IN DEVELOPMENT",
    tagline: "The neural cockpit & hardware bridge for your PC.",
    description:
      "A futuristic remote control ecosystem. An AI-native command layer: with 60Hz holographic trackpad, The zero-overhead Python PC companion daemon manages real-time hardware telemetry streams, secure Drop-Pod multi-file transfers, real-time WebRTC optical surveillance, live dual-node telemetry, Groq reasoning streams, and an MCP gateway that exposes native Android hardware to your AI agents - 100% local. zero-latency acoustic audio pipelines.",
    //github: "https://github.com/RootDeveloperDS/visar-edge-mobile",
    live: "https://visar-mobile.vercel.app/",
    span: "mobile",
    categories: ["mobile", "desktop", "api"],
    flagship: true,
    tech: ["Kotlin", "Jetpack Compose", "Python", "FastAPI", "WebSockets"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/VISAR-EDGE-MOBILE/app-tactical-grid.jpg?raw=true",
  },
  {
    id: "orbit-span",
    name: "OrbitSpan",
    tagline: "3D Planetary Scale, Real-Time Ephemeris & Newtonian Gravity Engine",
    description:
      "An interactive 3D astrophysics engine calculating real-time planetary positions using NASA's VSOP87 analytical theory, computing true Newtonian gravitational pull on user body mass (F = G·M·m / r²), and converting cosmic distances into human-scale physical benchmarks. Features high-framerate Three.js R185 WebGL rendering, PWA offline caching, and walkable city-scale models.",
    live: "https://orbitspan.vercel.app/",
    github: "https://github.com/RootDeveloperDS/Orbit-Span",
    span: "wide",
    flagship: true,
    categories: ["frontend", "ai-core"],
    tech: ["TypeScript", "React 19", "Three.js", "VSOP87 Ephemeris", "Tailwind CSS", "PWA"],
    image: "https://github.com/RootDeveloperDS/Orbit-Span/blob/main/public/appview.png?raw=true",
  },
  {
    id: "frame-my-avatar",
    name: "Frame My Avatar",
    tagline: "Client-Side Curved Text Avatar & Profile Frame Generator",
    description:
      "A high-performance client-side avatar framing studio for crafting circular profile picture frames with customizable curved typography, 4 perimeter watermark accents (Ribbon Trim, Crown Halo, Upper Quadrant, Radial Contour), multi-ring status palettes (#OPENTOWORK, #HIRING), full URL state serialization, and 1080x1080 HD PNG exports with embedded tEXt metadata. 100% private with zero server uploads.",
    live: "https://framemyavatar.vercel.app/",
    span: "wide",
    flagship: true,
    categories: ["frontend", "dev-tool"],
    tech: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS v4", "Radix UI", "Canvas 2D"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/frame-my-avatar/preview-dark-1.png?raw=true",
  },
  {
    id: "jarvis",
    name: "J.A.R.V.I.S. (Mark 1 → 21)",
    tagline: "Voice-enabled AI assistant: 21 iterations",
    description:
      "A comprehensive, voice-enabled AI assistant capable of executing deep system-level commands and opening local applications. Integrated conversational AI models facilitate reliable task execution across iterations.",
    github: "https://github.com/RootDeveloperDS/J.A.R.V.I.S./",
    span: "wide",
    categories: ["ai-core", "desktop"],
    flagship: true,
    tech: ["Python", "SpeechRecognition", "OpenAI", "Tkinter"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/JARVIS/jarvis-mark-20-blue.jpg?raw=true"
  },
  {
    id: "visar-intel",
    name: "VISAR Intel",
    tagline: "PWA Current Affairs / News Engine",
    description:
      "High-performance automated UPSC/SSC news distillation engine. Built as a Progressive Web App (PWA) featuring an optimized substring search engine, daily AI-driven MCQ pipelines, and a persistent layout architecture.",
    live: "https://visarintel.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/visar-intel",
    span: "lg",
    flagship: true,
    categories: ["fullstack"],
    tech: ["TanStack Start", "React 19", "Supabase", "Gemini API"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-intel/intel-main-dashboard-dark-1.png?raw=true",
  },
  {
    id: "neon-notes",
    name: "Neon Notes",
    tagline: "Cyberpunk note-taking: Zero-trust",
    description:
      "A secure, cyberpunk-inspired note-taking workspace optimized for programming in shared computer labs. Engineered with a zero-trust mindset, featuring dual-session authentication and strict session lifecycle management.",
    live: "https://neon-notes.vercel.app/",
    github: "https://github.com/RootDeveloperDS/MY-NEON-NOTES/",
    span: "lg",
    categories: ["fullstack", "frontend"],
    flagship: true,
    tech: ["Next.js", "Firebase", "ShadCN", "Zero-Trust Auth"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/neonnotes/dashboard-dark-v11.5.png?raw=true",
  },
  {
    id: "visar-edge-download-website",
    name: "VISAR Edge Release Hub",
    tagline: "Primary Landing Portal & Release Hub",
    description:
      "The central web interface hosting binary distribution pathways, installation schemas, and ecosystem release tracking.",
    live: "https://visar-edge.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/visar-edge-download-website",
    span: "lg",
    flagship: true,
    categories: ["frontend"],
    tech: ["Vite", "React", "Tailwind CSS"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-pc-product-page/main-hero-v10.0-dark.png?raw=true",
  },
  {
    id: "devanshsharmadev",
    name: "Personal Portfolio (Vite/React)",
    tagline: "Modular Cyberpunk Hub",
    description:
      "A highly scalable frontend architecture bridging dynamic data matrices, interactive Framer Motion animations, and deep technical generative engine optimization (GEO).",
    live: "https://devanshsharma.vercel.app/",
    github: "https://github.com/RootDeveloperDS/devanshsharmadev",
    span: "sm",
    flagship: true,
    categories: ["frontend"],
    tech: ["Vite", "React", "Framer Motion", "Tailwind CSS"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/devansh-portfolio/main-dashboard-dark-1.png?raw=true",
  },
  {
    id: "visar-agent-08",
    name: "Visar Agent 0.8 (v8.5.0)",
    tagline: "Premium Cyber Interface & AI Core",
    description:
      "Advanced chat ecosystem equipped with a context-aware sliding window memory, native asynchronous generator streaming engines, and passwordless deep-linked URL authentication.",
    live: "https://visar-agent-08.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/visar-agent-08",
    span: "sm",
    flagship: true,
    categories: ["fullstack", "ai-core"],
    tech: ["Next.js 15", "Firebase Auth", "Genkit Core", "Groq SDK"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-agent-0.8/scifi-theme-v9.0.0.png?raw=true",
  },
  {
    id: "viewport-detective",
    name: "Viewport Detective",
    tagline: "Real-time viewport inspector",
    description:
      "A minimalistic, real-time browser viewport inspector designed to help developers debug responsive designs with precision. Features live dimension tracking, device pixel ratio, and breakpoint visualization.",
    live: "https://viewportdetective.vercel.app/",
    github: "https://github.com/RootDeveloperDS/ViewPort_Detective/",
    span: "sm",
    flagship: true,
    categories: ["dev-tool", "frontend"],
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/viewport-detective/view-detect-dark-1.png?raw=true",
  },
  
  // ---------------------------------------------------------
  // ZONE 3: THE ACCORDION MATRIX (Archive Systems)
  // ---------------------------------------------------------
  
  {
    id: "git-uncommitted-scanner",
    name: "Git Uncommitted Scanner (scanrepos)",
    tagline: "High-Speed CLI & TUI Repository Scanner • PyPI Package",
    description:
      "A lightning-fast, cross-platform CLI and TUI utility that recursively deep-scans directories to instantly locate Git repositories with pending uncommitted changes, untracked files, and unpushed commits. Features an interactive Neon-Cyan Textual terminal UI, Rich progress tables, and one-command pip/uvx distribution on PyPI.",
    github: "https://github.com/RootDeveloperDS/git-uncommitted-scanner",
    live: "https://pypi.org/project/git-uncommitted-scanner/",
    span: "sm",
    categories: ["dev-tool", "automation"],
    tech: ["Python 3.9+", "Typer", "Rich", "Textual (TUI)", "PyPI", "Git CLI"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/git-uncommit-scanner/preview-1.png?raw=true",
  },
  {
    id: "formease",
    name: "FormEase",
    tagline: "Zero-Upload Client-Side Document & Exam Photo Formatter",
    description:
      "A privacy-first, 100% browser-based photo, signature, and document formatter & compressor engineered for government, visa, and entrance exam portals (UPSC, SSC, State PSC). Automatically handles strict pixel dimensions, target file size bounds (KB/MB), and format conversion entirely in client memory without uploading sensitive identity data to external servers.",
    github: "https://github.com/RootDeveloperDS/FormEase",
    live: "https://formease.deployxa.online/",
    span: "sm",
    categories: ["frontend", "dev-tool"],
    tech: ["React", "TypeScript", "Tailwind CSS", "Canvas API", "Web Workers"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/formease/preview-dark-1.png?raw=true",
  },
  {
    id: "netsage-ai",
    name: "NetSage AI (Cisco-AICTE VIP 2026)",
    tagline: "AI-Assisted Cisco Network Troubleshooter with Human Review",
    description:
      "A dual-engine hybrid network diagnostic platform built for the Cisco-AICTE Virtual Internship Program (VIP 2026) at Gyan Ganga Institute of Technology & Sciences (GGITS). Combines a deterministic rule checker with 26 regex parsers scanning raw Cisco IOS CLI outputs alongside context-constrained LLM diagnostics enforcing strict JSON schemas and verbatim evidence citation. Features an interactive Human-in-the-Loop (HITL) Streamlit review portal for NOC engineers.",
    github: "https://github.com/RootDeveloperDS/DevanshSharma-GGITS-AI",
    span: "sm",
    categories: ["ai-core", "dev-tool"],
    tech: ["Python 3.10+", "Streamlit", "Cisco IOS CLI", "Plotly", "LLM Prompting", "Regex Engine"],
  },
  {
    id: "visar-openwakeword-model",
    name: "VISAR Edge Wake Word Model",
    tagline: "Offline Neural Wake-Word Engine for Indian Phonetics",
    description:
      "Custom offline neural wake-word detection engine fine-tuned for Indian phonetics (Devanagari 'वि-सार' / 'Vee-saar'). Convolved with MIT Room Impulse Responses (RIRs) and calibrated against 96 real-world microphone telemetry samples to achieve 80.4% accuracy, 61.2% recall, and ultra-low false positive rate (~0.35/hr). Exports production runtime inference graphs in ONNX and TensorFlow Lite with weights hosted on Hugging Face.",
    github: "https://github.com/RootDeveloperDS/VISAR_OpenWakeWord_Model_Train",
    live: "https://huggingface.co/RootDeveloperDS/Visar_OpenWakeWord_Model",
    span: "sm",
    categories: ["ai-core"],
    tech: ["PyTorch", "openWakeWord", "ONNX", "TFLite", "Audio DSP", "MIT RIRs"],
  },
  
  {
    id: "visar-edge-v0-5",
    name: "VISAR EDGE V0.5",
    tagline: "Cyberpunk AI Assistant Interface",
    description:
      "A futuristic Next.js AI assistant web client featuring real-time token streaming, transparent error telemetry, horizontal smart replies, and dynamic URL parameter injection for instant model hot-swapping.",
    live: "https://visar-0-5.vercel.app/?opacity=1",
    //github: "https://github.com/RootDeveloperDS/visar-edge-v0.5",
    span: "sm",
    categories: ["fullstack"],
    tech: ["Next.js", "Tailwind CSS", "Gemini Flash", "Groq SDK"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-agent-0.5/main-dark-v4.1.0.0.png?raw=true",
  },
  {
    id: "visar-dev-kit",
    name: "VisarDevKit",
    tagline: "AI-Powered Developer Toolkit",
    description:
      "A unified Next.js workspace hosting 7 specialized developer utility flows. Engineered to handle code inline commenting, formatting conversion, and dependency extraction utilizing the Gemini 2.0 Flash model via Google Genkit.",
    live: "https://visar-dev-kit.vercel.app/",
    github: "https://github.com/RootDeveloperDS/VISAR-Dev-Kit",
    span: "sm",
    categories: ["dev-tool", "fullstack"],
    tech: ["Next.js 15", "Google Genkit", "Gemini 2.0 Flash", "Zod"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-dev-kit/main-1.png?raw=true",
  },
  {
    id: "visar-live-dashboard",
    name: "VISAR Edge Live Dashboard",
    tagline: "Real-time backend telemetry client",
    description:
      "A streamlined frontend metrics panel that maintains direct polling connections to the core VISAR backend to visualize live user socket connections.",
    live: "https://visaredge-dashboard.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/visaredge-dashboard",
    span: "sm",
    categories: ["frontend"],
    tech: ["React", "Tailwind CSS", "REST API"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-live-public-dashboard/page.png?raw=true",
  },
  {
    id: "visar-animation-lab",
    name: "VISAR Animation Lab",
    tagline: "Sci-Fi HUD & Component Framework",
    description:
      "An elite, high-performance library offering 16 categories of sci-fi HUDs, cyber-warfare glitches, and living backgrounds. Engineered with Intersection Observer APIs to maintain strict 60 FPS rendering.",
    live: "https://visar-animations-lab.vercel.app/",
    //github: "https://github.com/RootDeveloperDS/visar-edge-lab",
    span: "sm",
    categories: ["frontend"],
    tech: ["React 18", "GSAP 3", "TypeScript", "Tailwind CSS"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/visar-animation-lab/main-dark-v5.0.0.0.png?raw=true",
  },
  {
    id: "3d-brain-viewer",
    name: "3D Brain Viewer",
    tagline: "Interactive 3D WebGL Pipeline",
    description:
      "A hardware-accelerated 3D graphics demonstration tracking coordinate maps and handling real-time vertex rotation of a sci-fi brain model.",
    live: "https://rootdeveloperds.github.io/3d-brain-viewer/",
    github: "https://github.com/RootDeveloperDS/3d-brain-viewer",
    span: "sm",
    categories: ["frontend"],
    tech: ["HTML5", "WebGL/Three.js", "Vanilla JS"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/3d-brain-viewer/main-1.png?raw=true",
  },
  {
    id: "legacy-portfolio",
    name: "Legacy Personal Portfolio",
    tagline: "Historical Static Matrix",
    description:
      "The original, lightweight single-page frontend deployment utilized as an un-styled baseline template.",
    live: "https://rootdeveloperds.github.io/RootDeveloperDS/",
    github: "https://github.com/RootDeveloperDS/RootDeveloperDS",
    span: "sm",
    categories: ["frontend"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "https://github.com/RootDeveloperDS/CDN/blob/main/images/old-portfolio/main.png?raw=true",
  },
  {
    id: "wdc",
    name: "WDC (Windows Deep Cleaner)",
    tagline: "One-click system cleaner",
    description:
      "A lightweight, one-click desktop utility that deep-cleans Windows systems. It automates the removal of system temp files, prefetch data, and multi-browser caches through a minimal graphical interface.",
    live: "https://rootdeveloperds.odoo.com/shop/wdc-windows-deep-cleaner-windows-5",
    github: "https://github.com/RootDeveloperDS/WDC---Windows-Deep-Cleaner",
    span: "sm",
    categories: ["desktop", "dev-tool"],
    tech: ["Python 3", "Tkinter", "PyInstaller", "WinAPI"],
  },
  {
    id: "automation",
    name: "Workflow Automation Suite",
    tagline: "System optimization: File handling",
    description:
      "Standalone Python scripts focused on system optimization, complex file handling, and localized workflow automation. Replaced repetitive manual operational tasks with intelligent, conditional automation logic.",
    span: "sm",
    categories: ["automation", "dev-tool"],
    tech: ["Python", "OS Module", "Scheduling", "File I/O"],
  }
];

export const experience = {
  role: "Applied AI Developer",
  company: "Independent Projects",
  period: "2024 - Present",
  bullets: [
    "Architected autonomous multi-agent operating layers, local vector search pipelines, and Model Context Protocol (MCP) integrations.",
    "Engineered low-latency audio pipelines and fine-tuned offline neural wake-word models calibrated for Indian phonetics.",
    "Built high-performance client-side simulation engines and tools with React 19, Three.js WebGL, TanStack Start, and asynchronous Python.",
  ],
};

export const techStack = {
  languages: ["Python", "Kotlin", "TypeScript", "JavaScript", "C++", "SQL", "HTML5", "CSS3"],
  frameworks: [
    "PySide6", 
    "Jetpack Compose", 
    "Next.js 15", 
    "TanStack Start", 
    "React 19", 
    "FastAPI", 
    "Flask", 
    "Tkinter", 
    "Streamlit",
    "Textual (TUI)",
    "Typer & Rich",
    "Framer Motion", 
    "GSAP 3", 
    "Three.js", 
    "Tailwind CSS v4", 
    "ShadCN UI", 
    "Radix UI"
  ],
  ai: [
    "Model Context Protocol (MCP)",
    "Google Genkit", 
    "Gemini 2.0 Flash", 
    "Groq SDK", 
    "OpenAI API", 
    "LangChain", 
    "FAISS Vector Core", 
    "SQLite FTS5",
    "Open Wake Word", 
    "SpeechRecognition", 
    "Edge TTS", 
    "Audio DSP & MIT RIRs",
    "Scikit-Learn", 
    "Pandas", 
    "NumPy"
  ],
  concepts: [
    "Autonomous Multi-Agent Swarms",
    "5-Tier Cognitive Memory Mesh",
    "Model Context Protocol (MCP) Hub",
    "Deterministic Regex Diagnostic Engines",
    "Client-Side In-Memory Image Compression",
    "VSOP87 Ephemeris & Orbit Mechanics",
    "Asynchronous Thread Optimization",
    "Multi-Threaded Module Pre-Warming",
    "Dual-Branch Semantic Routing",
    "Zero-Trust Session Architecture",
    "Headless Bidirectional Socket Transport",
    "Ephemeral Observability Gated Telemetry",
    "Real-Time Generator Chunk Streaming",
    "Firebase Multi-Tenant Authentication",
    "Supabase RLS Data Infrastructures",
    "PWA Shell Offline Hydration",
    "GPU Accelerated Compositing Layers",
    "Win32 Core Telemetry Engineering"
  ],
};

export type TabId = "overview" | "projects" | "experience" | "terminal";

export const tabs: { id: TabId; label: string; mono: string }[] = [
  { id: "overview", label: "Overview", mono: "01" },
  { id: "projects", label: "Systems", mono: "02" },
  { id: "experience", label: "Experience", mono: "03" },
  { id: "terminal", label: "Terminal", mono: "04" },
];
