import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { SKILL_CATEGORIES, SKILLS } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { Code2, Cpu, Globe, Compass, ArrowRight } from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-5 h-5 text-[#D4B57A]" />,
  "ml-ai": <Cpu className="w-5 h-5 text-[#D4B57A]" />,
  frameworks: <Globe className="w-5 h-5 text-[#D4B57A]" />,
  exploring: <Compass className="w-5 h-5 text-[#D4B57A]" />,
};

export const metadata = {
  title: "Skills & Stack",
  description: `Technical skills for ${PROFILE.name}: Python, TypeScript, JavaScript, HTML5, CSS3, scikit-learn, Pandas, NumPy, OpenAI, Deep Learning, React, Node.js, Firebase, Git, Linux, and OWASP.`,
};

export default function SkillsPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="max-w-2xl mb-12">
          <Label dotColor="bg-[#D4B57A]">TECHNICAL CAPABILITIES</Label>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#F4EFE6] mt-3">
            Skills &amp; Stack
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#B4A9B3] leading-relaxed">
            Languages, ML/AI libraries, web frameworks, and security topics I build with and explore.
          </p>
        </div>

        <div className="space-y-12">
          {SKILL_CATEGORIES.map((cat) => {
            const skillsInCat = SKILLS.filter((s) => s.category === cat.id);

            return (
              <div key={cat.id} className="space-y-6">
                <div className="flex items-center gap-3 border-b border-[#342A38] pb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#18131C] border border-[#342A38] flex items-center justify-center">
                    {CATEGORY_ICONS[cat.id]}
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#F4EFE6] tracking-tight">
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-mono text-[#B4A9B3]">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {skillsInCat.map((skill) => {
                    const relatedProjects = PROJECTS.filter((p) =>
                      skill.relatedProjectSlugs.includes(p.slug)
                    );

                    return (
                      <Card
                        key={skill.id}
                        className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <span className="font-serif text-xl font-bold text-[#F4EFE6] tracking-tight">
                            {skill.name}
                          </span>

                          {relatedProjects.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-[#342A38]">
                              <span className="text-[11px] font-mono text-[#B4A9B3] block mb-2">
                                Used in:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {relatedProjects.map((proj) => (
                                  <Link
                                    key={proj.slug}
                                    href={`/projects/${proj.slug}`}
                                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#0E0B10] hover:bg-[#D4B57A] text-[#F4EFE6] hover:text-[#0E0B10] border border-[#342A38] transition-colors inline-flex items-center gap-1"
                                  >
                                    <span>{proj.title}</span>
                                    <ArrowRight className="w-2.5 h-2.5" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
