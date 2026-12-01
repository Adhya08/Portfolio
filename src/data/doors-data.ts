export interface DoorData {
  id: string;
  slug: "ai-ml" | "health-ai" | "web-apps" | "cybersecurity";
  title: string;
  brassTitle: string;
  tagline: string;
  checklist: string[];
  baseColor: string;
  darkColor: string;
  accentBorder: string;
  glowColor: string;
  href: string;
}

export const DOORS_DATA: DoorData[] = [
  {
    id: "door-ai-ml",
    slug: "ai-ml",
    title: "AI / ML",
    brassTitle: "AI / ML",
    tagline: "PREDICTIVE MODELS & APPLIED INTELLIGENCE",
    checklist: [
      "Infrastructure risk prediction from weather & traffic (Infra-Drishti)",
      "Legal contract analysis mapped to Indian laws (SamajhLe)",
      "Post-harvest decay modeling & NGO routing (Sanjeevani)",
      "Supervised learning & data pipelines (Python, scikit-learn, Pandas)",
      "End-to-end model training to web deployment",
    ],
    baseColor: "#261A26",
    darkColor: "#171018",
    accentBorder: "#7A2E4D",
    glowColor: "rgba(122, 46, 77, 0.45)",
    href: "/work/ai-ml",
  },
  {
    id: "door-health-ai",
    slug: "health-ai",
    title: "Health AI",
    brassTitle: "HEALTH AI",
    tagline: "NON-CLINICAL RESEARCH PROTOTYPES & TRIAGE",
    checklist: [
      "12-lead ECG classification on PTB-XL (Cardiac Analyst)",
      "ASCVD risk stratification & NICE CG95 triage",
      "Time-based vitals & symptom insights (PulseIQ)",
      "Multi-system risk tendencies & symptom mapping",
      "Research and educational prototype, not a medical device",
    ],
    baseColor: "#2E1722",
    darkColor: "#1B0D14",
    accentBorder: "#7A2E4D",
    glowColor: "rgba(212, 181, 122, 0.35)",
    href: "/work/health-ai",
  },
  {
    id: "door-web-apps",
    slug: "web-apps",
    title: "Web Apps",
    brassTitle: "WEB APPS",
    tagline: "FULL-STACK INTERFACES & REAL-TIME SYSTEMS",
    checklist: [
      "Conversational BI & dashboard generation (Dash-Talk)",
      "TypeScript & React interactive frontends",
      "Node.js & Fastify APIs with WebSocket updates",
      "Clean, responsive, accessible UI engineering",
      "Versioned workflows & collaborative builds",
    ],
    baseColor: "#1E1924",
    darkColor: "#120F16",
    accentBorder: "#564330",
    glowColor: "rgba(212, 181, 122, 0.32)",
    href: "/work/web-apps",
  },
  {
    id: "door-cybersecurity",
    slug: "cybersecurity",
    title: "Cybersecurity",
    brassTitle: "CYBERSECURITY",
    tagline: "FOUNDATIONS, OWASP & SECURE ENGINEERING",
    checklist: [
      "Cybersecurity-focused project work at Decode Labs",
      "Exploring Linux environments & system fundamentals",
      "Studying OWASP web application security principles",
      "Applying defensive thinking to web & ML deployments",
      "Continuous learning through hands-on labs & simulations",
    ],
    baseColor: "#19151E",
    darkColor: "#0F0C12",
    accentBorder: "#4A3B50",
    glowColor: "rgba(122, 46, 77, 0.38)",
    href: "/work/cybersecurity",
  },
];
