import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { SKILL_CATEGORIES, SKILLS } from "@/data/skills";

export function TechArsenal() {
  return (
    <Section
      id="skills"
      className="py-16 sm:py-24 bg-[#18131C]/50 border-t border-[#342A38] relative overflow-hidden"
    >
      <Container size="wide">
        <div className="border-b border-[#342A38] pb-6 mb-12">
          <Label dotColor="bg-[#D4B57A]">Technical Stack</Label>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4EFE6] tracking-tight mt-2">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat) => {
            const catSkills = SKILLS.filter((s) => s.category === cat.id);
            return (
              <div
                key={cat.id}
                className="rounded-3xl bg-[#18131C] border border-[#342A38] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F4EFE6]">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B4A9B3] mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {catSkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="inline-flex items-center px-3.5 py-2 rounded-full bg-[#0E0B10] border border-[#342A38] hover:border-[#D4B57A]/60 font-mono text-xs tracking-wide text-[#F4EFE6] transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
