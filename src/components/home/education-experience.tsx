"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Label } from "@/components/ui/label";
import { PROFILE } from "@/data/profile";
import { EXPERIENCE } from "@/data/experience";
import {
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Github,
  Linkedin,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

export function EducationExperience() {
  const [activeTab, setActiveTab] = React.useState<"both" | "experience" | "education">("both");

  return (
    <Section
      id="journey"
      className="py-16 sm:py-24 bg-[#0E0B10] border-t border-[#342A38] relative overflow-hidden"
    >
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#342A38] mb-10">
          <div>
            <Label dotColor="bg-[#D4B57A]">Academic &amp; Practical Foundations</Label>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F4EFE6] mt-2 tracking-tight">
              Education &amp; Experience
            </h2>
            <p className="text-sm sm:text-base text-[#B4A9B3] mt-2 max-w-2xl leading-relaxed">
              {PROFILE.degree} at {PROFILE.college}, alongside hands-on internships and job simulations.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#18131C] border border-[#342A38] self-start md:self-auto">
            {(["both", "experience", "education"] as const).map((tab) => {
              const label =
                tab === "both" ? "Overview" : tab === "experience" ? "Experience" : "Education";
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
                    isActive
                      ? "bg-[#D4B57A] text-[#0E0B10] shadow-sm"
                      : "text-[#B4A9B3] hover:text-[#F4EFE6]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual Window Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {/* Education Window */}
          {(activeTab === "both" || activeTab === "education") && (
            <div className="flex flex-col">
              <div className="rounded-3xl bg-[#18131C] border border-[#342A38] overflow-hidden shadow-2xl flex-1 flex flex-col justify-between">
                <div className="px-5 py-3.5 bg-[#211A27] border-b border-[#342A38] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#7A2E4D]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4B57A]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F4EFE6]/40" />
                    <span className="ml-2 font-mono text-xs text-[#B4A9B3] font-semibold">
                      education.terminal
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#D4B57A] font-bold">
                    <GraduationCap className="w-4 h-4" />
                    <span>2025 — 2029</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#D4B57A]/10 text-[#D4B57A] border border-[#D4B57A]/30">
                    UNDERGRADUATE · 2ND YEAR
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4EFE6] mt-3 tracking-tight">
                    B.Tech in Computer Science &amp; Engineering
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#D4B57A] font-semibold mt-1">
                    {PROFILE.college}
                  </p>

                  <p className="mt-4 text-sm text-[#B4A9B3] leading-relaxed">
                    {PROFILE.about}
                  </p>

                  <div className="mt-6 space-y-2.5 pt-4 border-t border-[#342A38]">
                    <div className="flex items-start gap-2.5 text-xs text-[#F4EFE6] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#D4B57A] flex-shrink-0 mt-0.5" />
                      <span>Building and deploying ML models with Python, scikit-learn, Pandas &amp; NumPy</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#F4EFE6] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#D4B57A] flex-shrink-0 mt-0.5" />
                      <span>Full-stack web development with React, TypeScript, JavaScript &amp; Node.js</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#F4EFE6] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#D4B57A] flex-shrink-0 mt-0.5" />
                      <span>Hackathon finalist at Thoughtworks Gurgaon (Top 3/150), IEEE DTU (Vihaan 9.0 &amp; X), Paytm Office &amp; SIH</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#0E0B10]/70 border-t border-[#342A38] flex items-center justify-between text-xs font-mono text-[#B4A9B3]">
                  <span>{PROFILE.location}</span>
                  <Link
                    href="/my-story"
                    className="text-[#D4B57A] hover:text-[#F4EFE6] font-bold flex items-center gap-1 transition-colors"
                  >
                    <span>Read Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Experience Window */}
          {(activeTab === "both" || activeTab === "experience") && (
            <div className="flex flex-col space-y-6">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-[#18131C] border border-[#342A38] overflow-hidden shadow-2xl"
                >
                  <div className="px-5 py-3 bg-[#211A27] border-b border-[#342A38] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#7A2E4D]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D4B57A]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F4EFE6]/40" />
                      <span className="ml-2 font-mono text-xs text-[#B4A9B3] font-semibold">
                        {item.fileLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#D4B57A] font-bold">
                      {item.kind === "Internship" ? (
                        <Briefcase className="w-3.5 h-3.5" />
                      ) : (
                        <Terminal className="w-3.5 h-3.5" />
                      )}
                      <span>{item.kind}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#D4B57A]/10 text-[#D4B57A] border border-[#D4B57A]/30">
                        {item.role.toUpperCase()}
                      </span>
                      <span className="text-xs font-mono text-[#F4EFE6] font-semibold">
                        {item.organization}
                        {item.period ? ` · ${item.period}` : ""}
                      </span>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-[#B4A9B3] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Connect Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider">
              Repositories &amp; Profiles
            </div>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#F4EFE6] tracking-tight">
              Explore Codebases &amp; Connect Directly
            </h4>
            <p className="text-xs text-[#B4A9B3] leading-relaxed max-w-xl">
              Open to AI/ML internships, data science, applied research, and hackathon teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-[#0E0B10] hover:bg-[#D4B57A] text-[#F4EFE6] hover:text-[#0E0B10] border border-[#342A38] hover:border-[#D4B57A] text-xs font-mono font-bold transition-all duration-200 group"
            >
              <Github className="w-4 h-4" />
              <span>GitHub / {PROFILE.githubHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-[#D4B57A] hover:bg-[#DFC593] text-[#0E0B10] text-xs font-mono font-bold transition-all duration-200 group"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn / {PROFILE.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
