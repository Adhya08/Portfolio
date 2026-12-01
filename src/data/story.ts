export interface StoryMilestone {
  id: string;
  period: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: "dtc-2025",
    period: "2025 – 2029",
    badge: "EDUCATION",
    title: "Joined Delhi Technical Campus (GGSIPU)",
    subtitle: "B.Tech in Computer Science & Engineering · 2nd Year",
    description:
      "Started my B.Tech in Computer Science & Engineering at Delhi Technical Campus, building a strong foundation in programming, data structures, and applied software engineering.",
    highlights: [
      "Focusing on machine learning, data science, and web application development",
      "Collaborating with peers on hackathon prototypes and open-source repositories",
    ],
  },
  {
    id: "internships-simulations",
    period: "Internships & Simulations",
    badge: "EXPERIENCE",
    title: "CodeAlpha, Decode Labs & Forage",
    subtitle: "Hands-on ML, Cybersecurity & Industry Simulations",
    description:
      "Gained practical exposure through internships at CodeAlpha (machine learning tasks and mentored model-building projects) and Decode Labs (cybersecurity-focused project work), alongside Forage job simulations.",
    highlights: [
      "CodeAlpha Intern: machine learning tasks and mentored model-building projects",
      "Decode Labs Intern: cybersecurity-focused project work",
      "Forage: virtual job simulations (labelled as simulations, not employment)",
    ],
  },
  {
    id: "hackathons",
    period: "Hackathons",
    badge: "COMPETITIVE SPRINTS",
    title: "Vihaan 9.0, Agent{a}thon, SIH 2025 & Techsprint",
    subtitle: "Rapid Prototyping Under Time Constraints",
    description:
      "Tested ideas in competitive sprints—placing 13th among 130 teams in the Software Track at Vihaan 9.0 (DTU), reaching Top 10 among 100 teams at Agent{a}thon (Paytm office), and participating in Smart India Hackathon 2025 and Techsprint (GDGoC, DTC).",
    highlights: [
      "Vihaan 9.0, DTU: Software Track, 13th among 130 teams",
      "Agent{a}thon, Paytm office: Top 10 among 100 teams",
      "Smart India Hackathon 2025 & Techsprint (GDGoC, DTC): participated",
    ],
  },
  {
    id: "projects",
    period: "Projects",
    badge: "SHIPPED BUILDS",
    title: "From Problem Framing to Deployed Models",
    subtitle: "AI/ML, Health AI & Web Applications",
    description:
      "Built and collaborated on real-world problem statements spanning infrastructure risk (Infra-Drishti), 12-lead ECG & vitals prototypes (Cardiac Analyst, PulseIQ), legal contract analysis (SamajhLe), post-harvest preservation (Sanjeevani), and conversational BI (Dash-Talk).",
    highlights: [
      "Combined Python ML/data pipelines with TypeScript and React interfaces",
      "Maintained strict non-clinical research disclaimers on Health AI prototypes",
    ],
  },
  {
    id: "goal",
    period: "Looking Ahead",
    badge: "GOAL",
    title: "Working in AI/ML & Applied Research",
    subtitle: "Open to Internships, Data Science & Hackathon Teams",
    description:
      "Continuing to deepen my skills in machine learning, deep learning, full-stack web apps, and foundational cybersecurity—with the goal of building reliable, impactful AI/ML systems.",
    highlights: [
      "Open to AI/ML internships, data science roles, and applied research",
      "Exploring Linux and OWASP to build safer, more resilient applications",
    ],
  },
];
