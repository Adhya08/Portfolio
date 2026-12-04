export interface ProfileData {
  name: string;
  firstName: string;
  monogram: string;
  degree: string;
  college: string;
  location: string;
  timezoneLabel: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  headline: string;
  roles: string[];
  about: string;
  openTo: string[];
  siteUrl: string;
  resumeUrl: string | null;
  abilityCardUrl: string | null;
  portrait: {
    colorSrc: string;
    grayscaleSrc: string;
    isPlaceholder: boolean;
  };
}

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://adhya-portfolio.example.com");

export const SITE_URL = resolvedSiteUrl.replace(/\/$/, "");

export const PROFILE: ProfileData = {
  name: "Adhya Kulshreshtha",
  firstName: "Adhya",
  monogram: "AK",
  degree: "B.Tech in Computer Science & Engineering, 2025–2029 (2nd year)",
  college: "Delhi Technical Campus (GGSIPU)",
  location: "Delhi, India",
  timezoneLabel: "IST / UTC+5:30",
  email: "adhyakul02021234@gmail.com",
  githubUrl: "https://github.com/Adhya08",
  githubHandle: "Adhya08",
  linkedinUrl: "https://www.linkedin.com/in/adhyakulshreshtha/",
  linkedinHandle: "adhyakulshreshtha",
  headline: "AI/ML Builder · Web App Developer · Exploring Cybersecurity",
  roles: [
    "AI/ML Builder",
    "Web App Developer",
    "Data Science Enthusiast",
    "Hackathon Competitor",
    "Cybersecurity Learner",
  ],
  about:
    "I'm a B.Tech CSE student at Delhi Technical Campus who builds and deploys machine learning applications. I like understanding a real problem, training a model for it and shipping the solution.",
  openTo: [
    "AI/ML internships",
    "Data science",
    "Applied research",
    "Hackathon teams",
  ],
  siteUrl: SITE_URL,
  resumeUrl: "/assets/Adhya-Kulshreshtha-Resume.pdf",
  abilityCardUrl: null,
  portrait: {
    colorSrc: "/assets/portrait-color.png",
    grayscaleSrc: "/assets/portrait-grayscale.png",
    isPlaceholder: false,
  },
};
