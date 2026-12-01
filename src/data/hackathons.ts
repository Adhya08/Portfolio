export interface HackathonItem {
  id: string;
  name: string;
  organiser: string;
  result: string;
  highlightTone: "gold" | "wine" | "neutral";
  track?: string;
  bio: string;
}

export const HACKATHONS: HackathonItem[] = [
  {
    id: "hackfest-thoughtworks",
    name: "HackFest 2026",
    organiser: "Tech4Hack & TRAE · Thoughtworks Technologies, Gurugram",
    result: "Top 3 among 150 Teams",
    highlightTone: "gold",
    track: "AI-Driven Hackathon · April 2026",
    bio: "Built SamajhLe, an AI legal document intelligence platform that inspects PDF and DOCX contracts for risky clauses, missing protections, unfairness scores, and plain-language signing verdicts.",
  },
  {
    id: "vihaan-x",
    name: "Vihaan X",
    organiser: "IEEE DTU · Delhi Technological University",
    result: "Top 15 Finalist",
    highlightTone: "gold",
    track: "2026 · Team Cybersecurity Build",
    bio: "Competed with SecureScan AI (CyberFocus2410), building the React 18 frontend and managing deployment/hosting for automated SAST scanning mapped to OWASP and India DPDP Act 2023 controls.",
  },
  {
    id: "vihaan-9",
    name: "Vihaan 9.0",
    organiser: "IEEE DTU · Delhi Technological University",
    result: "Top 20 Finalist · 13th in Software Track",
    highlightTone: "gold",
    track: "Software Track (130 Teams) · Team CuriQuad",
    bio: "Presented Cardiac Analyst, an ONNX-optimized 12-lead ECG classification (0.9265 macro AUROC), TreeSHAP ASCVD stratification, and NICE CG95 triage prototype.",
  },
  {
    id: "agentathon",
    name: "Agent{a}thon",
    organiser: "Nerds Room & Paytm AI · Paytm Office, Noida",
    result: "Top 10 among 100 Teams",
    highlightTone: "wine",
    track: "AI Agents Track · June 2026",
    bio: "Shortlisted among the top 10 teams out of 100 participating teams during the on-site AI agents hackathon hosted at the Paytm office in Noida.",
  },
  {
    id: "sih-2026",
    name: "Smart India Hackathon (SIH) 2026",
    organiser: "Delhi Technical Campus · Ministry of Education Innovation Cell",
    result: "Cleared Institutional Selection",
    highlightTone: "wine",
    track: "CyberRiskIQ · August 2026",
    bio: "Cleared the institutional selection round with CyberRiskIQ, quantifying Expected Annual Loss (₹) and optimizing cybersecurity mitigation budgets via 0/1 knapsack modeling.",
  },
  {
    id: "sih-2025",
    name: "Smart India Hackathon (SIH) 2025",
    organiser: "Delhi Technical Campus · Ministry of Education",
    result: "Cleared Institutional Selection",
    highlightTone: "neutral",
    track: "National Innovation Initiative · 2025",
    bio: "Cleared the college-level internal selection round at Delhi Technical Campus, advancing our problem-statement solution through institutional evaluation.",
  },
  {
    id: "techsprint-gdgoc",
    name: "Techsprint",
    organiser: "GDGoC · Delhi Technical Campus (DTC)",
    result: "Ranked Participant",
    highlightTone: "neutral",
    track: "Campus Hackathon",
    bio: "Earned ranked placement in the Google Developer Groups on Campus (GDGoC) Techsprint hosted at Delhi Technical Campus.",
  },
];
