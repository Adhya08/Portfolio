import * as React from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { STORY_MILESTONES } from "@/data/story";
import { PROFILE } from "@/data/profile";
import { Calendar } from "lucide-react";

export const metadata = {
  title: "My Story",
  description: `Academic and project journey of ${PROFILE.name} at ${PROFILE.college}, covering internships, hackathons, and AI/ML goals.`,
};

export default function MyStoryPage() {
  return (
    <Section className="py-12 sm:py-20 min-h-screen">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Sticky Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <Label dotColor="bg-[#D4B57A]">CHRONICLES &amp; MILESTONES</Label>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#F4EFE6] mt-3">
              My Story
            </h1>
            <p className="text-sm text-[#B4A9B3] leading-relaxed">
              {PROFILE.about}
            </p>

            <Card className="p-6 rounded-3xl bg-[#18131C] border border-[#342A38] shadow-xl">
              <span className="text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-widest">
                Academic Chapter
              </span>
              <div className="font-serif text-3xl font-bold text-[#F4EFE6] mt-1">
                2025 — 2029
              </div>
              <p className="text-xs font-mono text-[#B4A9B3] mt-2">
                {PROFILE.degree} · {PROFILE.college}
              </p>
              <div className="mt-4 pt-4 border-t border-[#342A38] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4B57A] animate-pulse" />
                <span className="text-xs font-mono text-[#D4B57A] font-semibold">
                  Open to AI/ML &amp; Data Science
                </span>
              </div>
            </Card>
          </div>

          {/* Right Column: Vertical Timeline */}
          <div className="lg:col-span-8 relative border-l border-[#342A38] pl-6 sm:pl-10 space-y-10">
            {STORY_MILESTONES.map((item) => (
              <div key={item.id} className="relative group">
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-[#0E0B10] border-2 border-[#D4B57A] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4B57A]" />
                </div>

                <Card className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#0E0B10] text-[#D4B57A] border border-[#342A38]">
                      {item.badge}
                    </span>
                    <span className="text-xs font-mono text-[#B4A9B3] font-semibold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#D4B57A]" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F4EFE6] tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs font-mono text-[#D4B57A] font-semibold">
                    {item.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-[#B4A9B3] leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2 pt-4 border-t border-[#342A38]">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="text-xs font-mono text-[#F4EFE6] flex items-start gap-2">
                        <span className="text-[#D4B57A] mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
