export interface TemplateInfo {
  id: string;
  name: string;
  family: string;
  type: "resume" | "cv";
  isPremium: boolean;
  isReleased: boolean;
  bestFor?: string;
  description: string;
  accentColor: string;
  fontFamily: string;
  layout: "single" | "two-column" | "three-column";
  hasPhoto?: boolean;
}

export const allTemplates: TemplateInfo[] = [
  // ─── RESUME ───────────────────────────────────────────────────────────────
  { id: "classic-clean", name: "Classic Clean", family: "classic", type: "resume", isPremium: false, isReleased: true, bestFor: "Business, Finance, Law", description: "Left-border section headers with clean typography. ATS-safe.", accentColor: "#1a2332", fontFamily: "Inter", layout: "single" },
  { id: "numbered-sections", name: "Numbered", family: "modern", type: "resume", isPremium: false, isReleased: true, bestFor: "Tech, Product, Creative", description: "Bold 01 02 03 numbers before each section for strong hierarchy.", accentColor: "#374151", fontFamily: "Inter", layout: "single" },
  { id: "minimal-spacious", name: "Minimal Spacious", family: "minimal", type: "resume", isPremium: false, isReleased: true, bestFor: "Consulting, Finance, Legal", description: "Maximum whitespace with hairline dividers. Quiet elegance.", accentColor: "#1f2937", fontFamily: "Inter", layout: "single" },
  { id: "compact-dense", name: "Compact Dense", family: "minimal", type: "resume", isPremium: false, isReleased: true, bestFor: "Senior Professionals", description: "Maximum information density — tight spacing, all on one page.", accentColor: "#1f2937", fontFamily: "Inter", layout: "single" },
  { id: "header-band-light", name: "Light Band", family: "professional", type: "resume", isPremium: false, isReleased: true, bestFor: "Business, HR, Operations", description: "Soft gray header band with subtle shadow. Professional.", accentColor: "#475569", fontFamily: "Inter", layout: "single" },
  { id: "letter-head", name: "Letterhead", family: "classic", type: "resume", isPremium: false, isReleased: true, bestFor: "Law, Government, Academia", description: "Letterhead-style with right-aligned address block at top.", accentColor: "#1a2332", fontFamily: "Inter", layout: "single" },
  // ─── CV: Academic Classic ─────────────────────────────────────────────────
  { id: "academic-formal", name: "Academic Formal", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Academia, Tenure Applications", description: "Traditional centered format with double horizontal rules.", accentColor: "#1e3a5f", fontFamily: "Inter", layout: "single" },
  { id: "professor-elegant", name: "Professor Elegant", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Senior Faculty, Department Heads", description: "Dignified centered layout with em-dash section decorations.", accentColor: "#166534", fontFamily: "Inter", layout: "single" },
  { id: "cv-nordic", name: "Nordic CV", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "European Academia", description: "Ultra-clean Nordic style — large name, abundant whitespace.", accentColor: "#374151", fontFamily: "Inter", layout: "single" },
  { id: "cv-humanities", name: "Humanities", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Literature, Philosophy, History", description: "Wide-margin scholarly layout for humanities and social sciences.", accentColor: "#1a2332", fontFamily: "Inter", layout: "single" },
  { id: "cv-minimal-academic", name: "Minimal Academic", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Established Professors", description: "Absolute minimum styling trusted by senior academics worldwide.", accentColor: "#374151", fontFamily: "Inter", layout: "single" },
  // ─── CV: Two-Column ───────────────────────────────────────────────────────
  { id: "scholar-modern", name: "Scholar Modern", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Graduate, Postdoc, Faculty", description: "Two-column with slate sidebar for contact, skills, and awards.", accentColor: "#475569", fontFamily: "Inter", layout: "two-column" },
  { id: "cv-two-dark-sidebar", name: "Academic Sidebar", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Research PIs, Faculty", description: "Dark sidebar with contact and keywords, clean white main content.", accentColor: "#1a2332", fontFamily: "Inter", layout: "two-column" },
  { id: "cv-photo-academic", name: "Photo Academic", family: "academic", type: "cv", hasPhoto: true, isPremium: false, isReleased: true, bestFor: "International Academia", description: "Circular headshot in sidebar alongside full academic CV.", accentColor: "#334155", fontFamily: "Inter", layout: "two-column" },
  { id: "cv-stem-modern", name: "STEM Modern", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "STEM, Engineering, Life Sciences", description: "Modern two-column format with technical skill grid.", accentColor: "#0f766e", fontFamily: "Inter", layout: "two-column" },
  // ─── CV: Publications / Research ──────────────────────────────────────────
  { id: "research-focused", name: "Research Focused", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Research Scientists, Lab Scientists", description: "Publications and research experience positioned prominently.", accentColor: "#0369a1", fontFamily: "Inter", layout: "single" },
  { id: "cv-publications", name: "Publications First", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Prolific Researchers", description: "Numbered citations [1][2] as the main visual focus.", accentColor: "#1e3a5f", fontFamily: "Inter", layout: "single" },
  { id: "phd-dynamic", name: "PhD Dynamic", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "PhD Students, Postdocs", description: "Split header with bold research trajectory and dynamic bullets.", accentColor: "#5b21b6", fontFamily: "Inter", layout: "single" },
  { id: "cv-grants-first", name: "Grants First", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Research PIs, Grant Writers", description: "Grants and funding highlighted in a prominent top section.", accentColor: "#1a4731", fontFamily: "Inter", layout: "single" },
  // ─── CV: Specialized ──────────────────────────────────────────────────────
  { id: "cv-banner-header", name: "University Banner", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "University Faculty", description: "Bold dark banner header like official university stationery.", accentColor: "#1e3a5f", fontFamily: "Inter", layout: "single" },
  { id: "cv-european", name: "European CV", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "European Institutions, EU Jobs", description: "Table-structured format with labeled rows inspired by Europass.", accentColor: "#1e3a5f", fontFamily: "Inter", layout: "single" },
  { id: "cv-industry", name: "Industry CV", family: "professional", type: "cv", isPremium: false, isReleased: true, bestFor: "Industry Research, R&D, Pharma", description: "Bridges academia and industry. Less formal, results-focused.", accentColor: "#1a2332", fontFamily: "Inter", layout: "single" },
  { id: "cv-interdisciplinary", name: "Interdisciplinary", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Cross-disciplinary Research", description: "Two-column highlighting multiple distinct research areas.", accentColor: "#374151", fontFamily: "Inter", layout: "two-column" },
  // ─── CV: Career Stage ─────────────────────────────────────────────────────
  { id: "cv-postdoc", name: "Postdoc CV", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Postdoctoral Researchers", description: "Research trajectory and publications front and center.", accentColor: "#1e3a5f", fontFamily: "Inter", layout: "single" },
  { id: "cv-lab-pi", name: "Lab PI", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "Principal Investigators", description: "Grants, mentorship, and lab management featured prominently.", accentColor: "#1a4731", fontFamily: "Inter", layout: "single" },
  { id: "cv-comprehensive", name: "Comprehensive", family: "academic", type: "cv", isPremium: false, isReleased: true, bestFor: "All Academic Positions", description: "Complete CV with every section displayed in full detail.", accentColor: "#1a2332", fontFamily: "Inter", layout: "single" },
];

export const templateFamilies = [
  { id: "all",    label: "All" },
  { id: "resume", label: "Resume" },
  { id: "cv",     label: "CV" },
];

export const layoutFilters = [
  { id: "all",          label: "All Layouts" },
  { id: "single",       label: "Single Column" },
  { id: "two-column",   label: "Two Column" },
  { id: "three-column", label: "Three Column" },
];

export const styleFilters = [
  { id: "all",          label: "All Styles" },
  { id: "classic",      label: "Classic" },
  { id: "modern",       label: "Modern" },
  { id: "minimal",      label: "Minimal" },
  { id: "creative",     label: "Creative" },
  { id: "professional", label: "Professional" },
  { id: "academic",     label: "Academic" },
];

export const getTemplateById = (id: string): TemplateInfo | undefined =>
  allTemplates.find((t) => t.id === id);

export const getReleasedTemplates = (): TemplateInfo[] =>
  allTemplates.filter((t) => t.isReleased);

export const getResumeTemplates = (): TemplateInfo[] =>
  allTemplates.filter((t) => t.type === "resume" && t.isReleased);

export const getCVTemplates = (): TemplateInfo[] =>
  allTemplates.filter((t) => t.type === "cv" && t.isReleased);

export const getFreeTemplates = (): TemplateInfo[] =>
  allTemplates.filter((t) => !t.isPremium);
