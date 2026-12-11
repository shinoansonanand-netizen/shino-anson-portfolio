import type { ProjectEntry, ProjectVisualKey } from "./types";

export type ProjectFilterCategory = "web-platform" | "desktop-systems";

export type CaseStudySlideVariant =
  | "cognova-cms"
  | "cognova-learner"
  | "cognova-architecture"
  | "laptopcast-console"
  | "laptopcast-playback"
  | "laptopcast-architecture"
  | "event-media-console"
  | "event-media-confidence"
  | "event-media-architecture";

export interface BrandSwatch {
  readonly name: string;
  readonly hex: string;
}

export interface ArchitectureLayer {
  readonly id: string;
  readonly layer: string;
  readonly title: string;
  readonly description: string;
  readonly components: readonly string[];
}

export interface CapabilityItem {
  readonly title: string;
  readonly description: string;
  readonly state: "implemented" | "planned";
}

export interface ProjectVisualSlide {
  readonly id: string;
  readonly variant: CaseStudySlideVariant;
  readonly title: string;
  readonly caption: string;
  readonly isConceptual: boolean;
  /** Optional real screenshot path inside public/projects/ when available */
  readonly imageSrc: string | null;
  readonly imageAlt: string;
}

export interface ChallengeLearningItem {
  readonly challenge: string;
  readonly learning: string;
}

export interface ProjectCaseStudy extends ProjectEntry {
  readonly filterCategory: ProjectFilterCategory;
  readonly statusLabel: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly tagline: string;
  readonly introduction: string;
  readonly problem: string;
  readonly objectives: readonly string[];
  readonly solution: string;
  readonly architectureOverview: string;
  readonly architectureLayers: readonly ArchitectureLayer[];
  readonly technologies: readonly {
    readonly name: string;
    readonly role: string;
  }[];
  readonly keyFeatures: readonly string[];
  readonly challengesAndLearnings: readonly ChallengeLearningItem[];
  readonly gallery: readonly ProjectVisualSlide[];
  /** Optional verified brand palette (e.g. Cognova) */
  readonly brandPalette?: readonly BrandSwatch[];
  /** Optional distinction between implemented foundations vs. planned architecture */
  readonly capabilityStatus?: readonly CapabilityItem[];
  /** Optional scope disclaimer shown cleanly on the case study */
  readonly scopeNote?: string;
}

export const projectsData: readonly ProjectCaseStudy[] = [
  {
    slug: "cognova",
    name: "Cognova",
    visualKey: "cognova" satisfies ProjectVisualKey,
    filterCategory: "web-platform",
    category: "EdTech & CMS",
    statusLabel: "Full-Stack Platform",
    seoTitle: "Cognova — EdTech & CMS Case Study",
    seoDescription:
      "Cognova is a full-stack EdTech platform and CMS built by Shino Anson using React 18, Vite, Python Flask, MySQL, JWT auth, and Google Cloud Storage.",
    summary: "Educational technology platform and CMS.",
    tagline:
      "Structured educational content management, course publishing, and authenticated administration.",
    introduction:
      "Cognova is a full-stack educational technology platform and content management system built to organize courses, manage learning resources, and provide authenticated administrative control with a cohesive brand identity.",
    problem:
      "Educational platforms often split course authoring, media asset handling, and learner delivery across disconnected tools. Managing structured courses and administrative updates cleanly requires a unified CMS paired with reliable authentication and cloud media storage.",
    objectives: [
      "Provide a structured administrative CMS for creating, organizing, and updating educational content and courses.",
      "Separate frontend client workflows from backend data persistence through clean RESTful APIs.",
      "Protect administrative and authenticated user workflows with stateless JWT authentication.",
      "Support both production-grade MySQL storage and SQLite compatibility for frictionless local development.",
      "Offload educational media storage reliably to Google Cloud Storage.",
    ],
    solution:
      "Cognova pairs a React 18 single-page application built with Vite and React Router with a Python Flask backend powered by Flask-SQLAlchemy. Authentication is handled via JSON Web Tokens (JWT), media assets integrate with Google Cloud Storage, and the ORM layer cleanly bridges MySQL with SQLite for local development compatibility.",
    architectureOverview:
      "A decoupled client-server architecture separating interactive course authoring and browsing in React 18 from data modeling, JWT verification, and cloud media orchestration in Flask.",
    architectureLayers: [
      {
        id: "cognova-frontend",
        layer: "Frontend Application",
        title: "React 18 + Vite + React Router",
        description:
          "Client-side routed interface for course discovery, educational content presentation, and administrative CMS workflows using Cognova's Purple, Gold, Ivory, and Charcoal visual language.",
        components: [
          "React 18 UI Views",
          "Vite Dev & Build Pipeline",
          "React Router Navigation",
          "Protected Admin Routes",
        ],
      },
      {
        id: "cognova-backend",
        layer: "API & Auth Layer",
        title: "Python Flask + JWT Authentication",
        description:
          "Modular Flask endpoints validating JWT credentials, handling CMS CRUD workflows, and enforcing authenticated access boundaries for course and content administration.",
        components: [
          "Flask REST Endpoints",
          "JWT Token Auth",
          "Course & CMS Controllers",
          "Media Upload Coordination",
        ],
      },
      {
        id: "cognova-data",
        layer: "Data & Media Storage",
        title: "Flask-SQLAlchemy + MySQL / SQLite + GCS",
        description:
          "Relational data models mapped through Flask-SQLAlchemy with MySQL support, SQLite compatibility during local development, and Google Cloud Storage for uploaded media.",
        components: [
          "Flask-SQLAlchemy ORM",
          "MySQL",
          "SQLite Dev Compatibility",
          "Google Cloud Storage",
        ],
      },
    ],
    technologies: [
      { name: "React 18", role: "Component-based frontend UI" },
      { name: "Vite", role: "Fast frontend bundling and dev server" },
      { name: "React Router", role: "Client-side routing and protected views" },
      { name: "Python", role: "Core backend programming language" },
      { name: "Flask", role: "Lightweight backend web framework and API layer" },
      { name: "Flask-SQLAlchemy", role: "ORM layer for structured relational models" },
      { name: "MySQL", role: "Relational database for structured course & CMS data" },
      { name: "SQLite", role: "Lightweight database compatibility for local development" },
      { name: "JWT", role: "Token-based authentication and route protection" },
      { name: "Google Cloud Storage", role: "Cloud object storage for educational media" },
    ],
    tags: ["React 18", "Vite", "Flask", "Python", "MySQL", "JWT", "GCS"],
    keyFeatures: [
      "Course management workflow for organizing structured educational modules.",
      "Administrative CMS interface for managing and updating learning content.",
      "JWT-based authentication separating public views from administrative actions.",
      "Dual-compatible SQLAlchemy data layer supporting MySQL and local SQLite development.",
      "Google Cloud Storage integration for decoupled media asset management.",
      "Cohesive Cognova brand identity across Charcoal, Ivory, Purple, and Gold tokens.",
    ],
    challengesAndLearnings: [
      {
        challenge:
          "Keeping local development setup fast without diverging from MySQL relational behavior.",
        learning:
          "Structuring schema definitions cleanly through Flask-SQLAlchemy made SQLite compatibility straightforward while preserving disciplined relational constraints.",
      },
      {
        challenge:
          "Coordinating authenticated CMS updates with external cloud media uploads.",
        learning:
          "Decoupling JWT-protected metadata updates in Flask from Google Cloud Storage object handling kept request flows maintainable and predictable.",
      },
    ],
    brandPalette: [
      { name: "Cognova Purple", hex: "#552B7A" },
      { name: "Cognova Gold", hex: "#F2B84B" },
      { name: "Cognova Ivory", hex: "#FFF9EF" },
      { name: "Cognova Charcoal", hex: "#24202A" },
    ],
    gallery: [
      {
        id: "cognova-cms",
        variant: "cognova-cms",
        title: "Administrative CMS & Course Management",
        caption:
          "Conceptual UI preview illustrating Cognova's course authoring dashboard and editorial hierarchy using its Purple, Gold, Ivory, and Charcoal palette.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of Cognova administrative CMS and course management interface",
      },
      {
        id: "cognova-learner",
        variant: "cognova-learner",
        title: "Educational Content & Authenticated Flow",
        caption:
          "Conceptual UI preview representing structured educational modules, JWT-authenticated session states, and cloud-backed media items.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of Cognova educational content workspace",
      },
      {
        id: "cognova-architecture",
        variant: "cognova-architecture",
        title: "Full-Stack System & Storage Architecture",
        caption:
          "Conceptual architecture visual mapping React 18/Vite/React Router to Flask, JWT, Flask-SQLAlchemy, MySQL/SQLite, and Google Cloud Storage.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual architecture schematic for Cognova frontend, Flask backend, database, and cloud storage",
      },
    ],
    role: null,
    period: null,
    repositoryUrl: null,
    liveUrl: null,
    mediaPath: null,
  },
  {
    slug: "laptopcast",
    name: "LaptopCast",
    visualKey: "laptopcast" satisfies ProjectVisualKey,
    filterCategory: "desktop-systems",
    category: "Casting Application",
    statusLabel: "Windows Desktop App",
    seoTitle: "LaptopCast — Casting App Case Study",
    seoDescription:
      "LaptopCast is a Chromecast-inspired Windows desktop casting app by Shino Anson using Electron, DIAL endpoints, YouTubeView, and native fullscreen.",
    summary: "Chromecast-inspired laptop casting application.",
    tagline:
      "Turning a Windows laptop into a dedicated cast receiver and playback surface.",
    introduction:
      "LaptopCast is a Chromecast-inspired Windows desktop application designed around sender and receiver casting workflows, combining DIAL endpoints, Electron main-process window control, a browser-based playback engine, and native fullscreen presentation.",
    problem:
      "Dedicated casting hardware is not always available when connecting a laptop to a larger display or projector. Reproducing a clean cast-to-screen experience directly on a Windows laptop requires coordinating local discovery endpoints, receiver window management, and uninterrupted media playback.",
    objectives: [
      "Implement sender and receiver functionality tailored to a Windows desktop workflow.",
      "Expose DIAL endpoints to handle receiver discovery and playback launch signaling.",
      "Coordinate application lifecycle and native fullscreen window transitions via the Electron main process.",
      "Render cast media smoothly through a browser-based playback engine including YouTubeView.",
    ],
    solution:
      "LaptopCast leverages Electron's main process on Windows to host a browser-based playback engine and manage native fullscreen transitions cleanly. DIAL endpoints bridge sender discovery and receiver launch signals, while a dedicated YouTubeView handles web-based video playback inside the desktop receiver shell.",
    architectureOverview:
      "A desktop sender-receiver architecture where DIAL signaling communicates with an Electron main process that manages native fullscreen state and hosts the browser playback view.",
    architectureLayers: [
      {
        id: "laptopcast-signaling",
        layer: "Discovery & Signaling",
        title: "Sender & Receiver DIAL Endpoints",
        description:
          "DIAL-based endpoints enabling sender devices to discover the receiver endpoint and trigger playback sessions cleanly.",
        components: [
          "Sender Workflow",
          "Receiver Endpoint",
          "DIAL Endpoints",
          "Launch Signaling",
        ],
      },
      {
        id: "laptopcast-electron",
        layer: "Desktop Shell",
        title: "Electron Main Process (Windows)",
        description:
          "Manages desktop window lifecycle, IPC coordination, and native Windows fullscreen handling for distraction-free viewing.",
        components: [
          "Electron Main Process",
          "Windows Desktop Lifecycle",
          "Native Fullscreen Handling",
          "Window State Control",
        ],
      },
      {
        id: "laptopcast-playback",
        layer: "Playback Surface",
        title: "Browser-Based Playback Engine & YouTubeView",
        description:
          "Dedicated browser playback surface hosting YouTubeView to render cast video sessions inside the Electron window.",
        components: [
          "Browser Playback Engine",
          "YouTubeView",
          "Playback Controls Surface",
          "Receiver Idle Screen",
        ],
      },
    ],
    technologies: [
      { name: "Windows Desktop", role: "Target desktop operating environment" },
      { name: "Electron Main Process", role: "Native window orchestration and fullscreen control" },
      { name: "DIAL Endpoints", role: "Cast discovery and launch signaling protocol" },
      { name: "Browser Playback Engine", role: "Embedded web rendering surface for media" },
      { name: "YouTubeView", role: "Dedicated view managing video playback sessions" },
    ],
    tags: ["Electron", "Windows Desktop", "DIAL", "YouTubeView", "Playback"],
    keyFeatures: [
      "Sender and receiver casting model inspired by dedicated casting devices.",
      "DIAL endpoint handling for local receiver discovery and launch triggers.",
      "Electron main-process integration for Windows desktop window control.",
      "Browser-based playback engine with a dedicated YouTubeView surface.",
      "Native fullscreen handling for clean, edge-to-edge media playback.",
    ],
    challengesAndLearnings: [
      {
        challenge:
          "Coordinating web playback views with native Windows fullscreen behavior inside Electron.",
        learning:
          "Centralizing window state and fullscreen transitions in the Electron main process prevented layout glitches when entering or exiting playback.",
      },
      {
        challenge:
          "Structuring receiver signaling cleanly between sender actions and the playback view.",
        learning:
          "Separating DIAL endpoint handling from the browser playback engine made the receiver architecture easier to reason about and extend.",
      },
    ],
    gallery: [
      {
        id: "laptopcast-console",
        variant: "laptopcast-console",
        title: "Sender & Receiver Connection Flow",
        caption:
          "Conceptual UI preview showing LaptopCast sender targeting, DIAL endpoint discovery state, and receiver readiness on Windows.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of LaptopCast sender and receiver connection interface",
      },
      {
        id: "laptopcast-playback",
        variant: "laptopcast-playback",
        title: "YouTubeView & Native Fullscreen Stage",
        caption:
          "Conceptual UI preview illustrating the browser-based playback engine hosting YouTubeView with Electron native fullscreen control.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of LaptopCast YouTubeView playback stage",
      },
      {
        id: "laptopcast-architecture",
        variant: "laptopcast-architecture",
        title: "Electron & DIAL Casting Architecture",
        caption:
          "Conceptual architecture visual tracing Sender signaling through DIAL endpoints into the Electron main process and browser playback engine.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual architecture diagram of LaptopCast DIAL endpoints and Electron main process",
      },
    ],
    role: null,
    period: null,
    repositoryUrl: null,
    liveUrl: null,
    mediaPath: null,
  },
  {
    slug: "event-media-control-system",
    name: "Event Media Control System",
    visualKey: "event-media" satisfies ProjectVisualKey,
    filterCategory: "desktop-systems",
    category: "Multi-Screen Media",
    statusLabel: "Core + Planned Architecture",
    seoTitle: "Event Media Control System — Case Study",
    seoDescription:
      "Multi-screen event media desktop architecture by Shino Anson featuring an Operator Console, Display Nodes, Screen Cards, and realtime cue protocol.",
    summary: "Multi-screen event media management desktop application.",
    tagline:
      "Coordinating live event display outputs through a dedicated Operator Console and Display Nodes.",
    introduction:
      "Event Media Control System is a desktop application architecture for managing multiple event display screens from one Operator Console. It separates control workflows from Display Nodes while pairing screen cards, a realtime command protocol, and a planned low-latency confidence preview pipeline.",
    problem:
      "Live events often depend on multiple projection screens, stage backdrops, and confidence monitors controlled under time pressure. Managing what plays on each physical output without visual verification or a clean command protocol increases operator friction and error risk.",
    objectives: [
      "Separate operator control workflows (Operator Console) from output rendering surfaces (Display Nodes).",
      "Provide clear screen management through visual Screen Cards and a Confidence Preview concept.",
      "Define a clean API contract and realtime command protocol for coordinated multi-screen media cues.",
      "Architect an asynchronous binary WebP confidence-preview pipeline targeting 30 FPS.",
      "Design native display enumeration and physical output detection for reliable screen targeting.",
    ],
    solution:
      "The system splits responsibilities between an Operator Console and Display Node architecture communicating over a structured API contract and realtime command protocol. Screen management is organized around visual Screen Cards, while higher-throughput confidence preview streaming (asynchronous binary WebP at a 30 FPS target) and native physical display enumeration are explicitly mapped as planned architectural milestones.",
    architectureOverview:
      "A two-tier control-and-output desktop design isolating operator UI responsiveness from display rendering, with explicit distinction between implemented capabilities and planned architecture.",
    architectureLayers: [
      {
        id: "emcs-console",
        layer: "Control Surface",
        title: "Operator Console & Screen Cards",
        description:
          "Central desktop workspace for managing multiple event displays via Screen Cards, media selection, and confidence preview panels.",
        components: [
          "Operator Console",
          "Screen Management",
          "Screen Cards",
          "Confidence Preview UI",
        ],
      },
      {
        id: "emcs-protocol",
        layer: "Communication Layer",
        title: "Realtime Command Protocol & API Contract",
        description:
          "Structured messaging contract coordinating screen state updates, media cues, and binary preview frame transport between Console and Nodes.",
        components: [
          "API Contract",
          "Realtime Command Protocol",
          "Async Binary WebP Pipeline (Planned)",
          "30 FPS Preview Target (Planned)",
        ],
      },
      {
        id: "emcs-display",
        layer: "Output Layer",
        title: "Display Node & Physical Output Mapping",
        description:
          "Dedicated Display Node surface managing assigned event screens, with planned native display enumeration and physical output detection.",
        components: [
          "Display Node",
          "Multi-Screen Media Management",
          "Native Display Enumeration (Planned)",
          "Physical Output Detection (Planned)",
        ],
      },
    ],
    technologies: [
      { name: "Operator Console", role: "Centralized desktop UI for managing event screens" },
      { name: "Display Node", role: "Dedicated output surface assigned to event displays" },
      { name: "Realtime Command Protocol", role: "Low-latency screen cue and state messaging" },
      { name: "API Contract", role: "Typed boundary between console actions and display nodes" },
      { name: "Async Binary WebP Pipeline", role: "Planned 30 FPS confidence preview transport" },
      { name: "Native Display Enumeration", role: "Planned physical output discovery and mapping" },
    ],
    tags: [
      "Operator Console",
      "Display Node",
      "Realtime Protocol",
      "Binary WebP",
      "Multi-Screen",
    ],
    keyFeatures: [
      "Operator Console interface organized around scannable Screen Cards.",
      "Dedicated Display Node model for multi-screen event media management.",
      "Explicit API contract and realtime command protocol between control and display layers.",
      "Confidence preview design targeting 30 FPS via an asynchronous binary WebP pipeline (planned architecture).",
      "Native display enumeration and physical output detection blueprint (planned architecture).",
    ],
    capabilityStatus: [
      {
        title: "Operator Console & Screen Cards",
        description:
          "Core screen management workspace layout, screen card organization, and multi-screen media control structure.",
        state: "implemented",
      },
      {
        title: "API Contract & Realtime Command Protocol Design",
        description:
          "Defined command structures and messaging boundaries between Operator Console and Display Nodes.",
        state: "implemented",
      },
      {
        title: "Display Node Architecture",
        description:
          "Separation of operator controls from screen playback outputs for multi-screen event workflows.",
        state: "implemented",
      },
      {
        title: "Asynchronous Binary WebP Confidence Preview (30 FPS Target)",
        description:
          "Planned binary frame pipeline designed to deliver smooth operator confidence previews without blocking playback.",
        state: "planned",
      },
      {
        title: "Native Display Enumeration & Physical Output Detection",
        description:
          "Planned OS-level display discovery for automatic identification and mapping of connected physical monitors/projectors.",
        state: "planned",
      },
    ],
    scopeNote:
      "This case study explicitly separates implemented foundation capabilities from planned architecture milestones; planned capabilities are not presented as production-ready.",
    challengesAndLearnings: [
      {
        challenge:
          "Designing confidence previews that remain responsive without competing with live screen playback.",
        learning:
          "Architecting an asynchronous binary WebP pipeline with an explicit 30 FPS target isolates frame encoding and transport from the main playback loop.",
      },
      {
        challenge:
          "Keeping multi-screen commands deterministic across separate console and display processes.",
        learning:
          "Writing a formal API contract and realtime command protocol up front prevents ambiguous screen states during rapid cue changes.",
      },
    ],
    gallery: [
      {
        id: "emcs-console-view",
        variant: "event-media-console",
        title: "Operator Console & Screen Cards",
        caption:
          "Conceptual UI preview depicting the Operator Console grid, individual Screen Cards, and multi-screen cue management.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of Event Media Control System Operator Console and Screen Cards",
      },
      {
        id: "emcs-confidence-view",
        variant: "event-media-confidence",
        title: "Confidence Preview & Binary WebP Pipeline (Planned)",
        caption:
          "Conceptual preview of the planned asynchronous binary WebP confidence monitor interface designed around a 30 FPS preview target.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual UI preview of Event Media Control System confidence preview monitor",
      },
      {
        id: "emcs-architecture-view",
        variant: "event-media-architecture",
        title: "Console ↔ Display Node Protocol Architecture",
        caption:
          "Conceptual architecture visual contrasting implemented Console/Node contract layers with planned binary WebP streaming and native display enumeration.",
        isConceptual: true,
        imageSrc: null,
        imageAlt:
          "Conceptual architecture diagram for Event Media Control System Operator Console and Display Node",
      },
    ],
    role: null,
    period: null,
    repositoryUrl: null,
    liveUrl: null,
    mediaPath: null,
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  readonly previous: ProjectCaseStudy;
  readonly next: ProjectCaseStudy;
} {
  const index = projectsData.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous =
    projectsData[(safeIndex - 1 + projectsData.length) % projectsData.length];
  const next = projectsData[(safeIndex + 1) % projectsData.length];
  return { previous, next };
}
