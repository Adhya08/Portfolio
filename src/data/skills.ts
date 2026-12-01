export type SkillCategory = "languages" | "ml-ai" | "frameworks" | "exploring";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  relatedProjectSlugs: string[];
}

export const SKILL_CATEGORIES: {
  id: SkillCategory;
  title: string;
  description: string;
}[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used for ML modeling, systems scripting, SQL analytics, and full-stack interfaces.",
  },
  {
    id: "ml-ai",
    title: "Machine Learning, Deep Learning & Explainability",
    description: "Predictive modeling, signal processing, molecular descriptors, XAI attribution, and ONNX inference.",
  },
  {
    id: "frameworks",
    title: "APIs, Web Frameworks & Deployment",
    description: "Production web interfaces, FastAPI backends, cross-platform apps, testing, and container workflows.",
  },
  {
    id: "exploring",
    title: "Cybersecurity & Security Tooling",
    description: "Static analysis, secret detection, DPDP Act compliance mapping, and Linux security fundamentals.",
  },
];

export const SKILLS: SkillItem[] = [
  // Languages
  {
    id: "python",
    name: "Python",
    category: "languages",
    relatedProjectSlugs: ["cardiac-analyst", "toxiguard", "crc-microbiome-analyst", "pulseiq", "sanjeevani"],
  },
  {
    id: "cpp",
    name: "C++",
    category: "languages",
    relatedProjectSlugs: [],
  },
  {
    id: "sql",
    name: "SQL",
    category: "languages",
    relatedProjectSlugs: ["dash-talk"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    relatedProjectSlugs: ["infra-drishti", "samajhle", "dash-talk", "sanjeevani"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    relatedProjectSlugs: ["cyberriskiq", "pulseiq"],
  },
  {
    id: "dart",
    name: "Dart",
    category: "languages",
    relatedProjectSlugs: ["phishleakguard"],
  },

  // ML, DL & XAI
  {
    id: "scikit-learn",
    name: "scikit-learn",
    category: "ml-ai",
    relatedProjectSlugs: ["crc-microbiome-analyst", "trustledger", "sanjeevani"],
  },
  {
    id: "tensorflow-keras",
    name: "TensorFlow / Keras",
    category: "ml-ai",
    relatedProjectSlugs: ["cardiac-analyst"],
  },
  {
    id: "pytorch",
    name: "PyTorch",
    category: "ml-ai",
    relatedProjectSlugs: ["pneumovision", "cardiac-analyst"],
  },
  {
    id: "xgboost-lightgbm",
    name: "XGBoost / LightGBM",
    category: "ml-ai",
    relatedProjectSlugs: ["toxiguard", "cardiac-analyst"],
  },
  {
    id: "shap-xai",
    name: "SHAP & TreeSHAP",
    category: "ml-ai",
    relatedProjectSlugs: ["toxiguard", "cardiac-analyst", "crc-microbiome-analyst"],
  },
  {
    id: "onnx-runtime",
    name: "ONNX Runtime",
    category: "ml-ai",
    relatedProjectSlugs: ["cardiac-analyst"],
  },
  {
    id: "pandas-numpy-scipy",
    name: "pandas · NumPy · SciPy",
    category: "ml-ai",
    relatedProjectSlugs: ["cardiac-analyst", "crc-microbiome-analyst", "pulseiq"],
  },
  {
    id: "rdkit",
    name: "RDKit",
    category: "ml-ai",
    relatedProjectSlugs: ["toxiguard"],
  },
  {
    id: "llm-integration",
    name: "LLM Application Integration",
    category: "ml-ai",
    relatedProjectSlugs: ["toxiguard", "samajhle", "hireloop", "launchlens", "dash-talk", "phishleakguard", "healthvault"],
  },

  // Web & Deployment
  {
    id: "react-nextjs",
    name: "React / Next.js",
    category: "frameworks",
    relatedProjectSlugs: ["cardiac-analyst", "pneumovision", "toxiguard", "securescan-ai", "cyberriskiq", "infra-drishti", "samajhle", "hireloop", "launchlens"],
  },
  {
    id: "fastapi-rest",
    name: "FastAPI & REST APIs",
    category: "frameworks",
    relatedProjectSlugs: ["cardiac-analyst", "pneumovision", "securescan-ai", "trustledger", "toxiguard"],
  },
  {
    id: "flutter-firebase",
    name: "Flutter & Firebase",
    category: "frameworks",
    relatedProjectSlugs: ["phishleakguard"],
  },
  {
    id: "docker-pytest",
    name: "Docker & Pytest",
    category: "frameworks",
    relatedProjectSlugs: ["securescan-ai", "cardiac-analyst", "crc-microbiome-analyst"],
  },
  {
    id: "git-vercel",
    name: "Git · GitHub · Vercel",
    category: "frameworks",
    relatedProjectSlugs: ["securescan-ai", "cardiac-analyst"],
  },

  // Cybersecurity & Exploring
  {
    id: "owasp-dpdp",
    name: "OWASP & DPDP '23",
    category: "exploring",
    relatedProjectSlugs: ["securescan-ai", "cyberriskiq"],
  },
  {
    id: "sast-scanners",
    name: "Semgrep · Gitleaks · Bandit",
    category: "exploring",
    relatedProjectSlugs: ["securescan-ai"],
  },
  {
    id: "linux",
    name: "Linux",
    category: "exploring",
    relatedProjectSlugs: ["securescan-ai", "crc-microbiome-analyst"],
  },
];
