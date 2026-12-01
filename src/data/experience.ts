export interface ExperienceItem {
  id: string;
  fileLabel: string;
  kind: "Internship" | "Job Simulation";
  role: string;
  organization: string;
  period?: string;
  summary: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "codealpha",
    fileLabel: "internship_ml.log",
    kind: "Internship",
    role: "Machine Learning Intern",
    organization: "CodeAlpha",
    period: "2026",
    summary:
      "Completed applied machine learning project tasks in Python involving dataset preprocessing, feature engineering, classification/regression modeling, and evaluation.",
  },
  {
    id: "decode-labs",
    fileLabel: "internship_cybersec.log",
    kind: "Internship",
    role: "Cybersecurity Intern",
    organization: "Decode Labs",
    period: "2026",
    summary:
      "Practiced foundational application security assessments, OWASP risk awareness, and cybersecurity analysis workflows across guided security tasks.",
  },
  {
    id: "forage",
    fileLabel: "forage_simulations.log",
    kind: "Job Simulation",
    role: "Job Simulation Participant",
    organization: "Forage",
    summary:
      "Worked through industry-style virtual job simulations covering structured analytical problem framing, technical workflows, and practical engineering deliverables.",
  },
];
