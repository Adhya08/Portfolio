"use client";

import * as React from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { DeviceMockup } from "@/components/projects/device-mockup";
import { Card } from "@/components/ui/card";
import { ArrowRight, Search, Github, AlertCircle } from "lucide-react";

const DOMAIN_TABS = [
  { id: "all", label: "All Works" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "health-ai", label: "Health AI" },
  { id: "web-apps", label: "Web Apps" },
  { id: "cybersecurity", label: "Cybersecurity" },
];

export function ProjectsDirectory() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredProjects = React.useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesTab = activeTab === "all" || p.domain === activeTab;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="w-full">
      {/* Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#342A38]">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {DOMAIN_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
                  isActive
                    ? "bg-[#D4B57A] text-[#0E0B10] shadow-sm"
                    : "bg-[#18131C] text-[#B4A9B3] hover:text-[#F4EFE6] border border-[#342A38] hover:border-[#D4B57A]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B4A9B3]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#18131C] border border-[#342A38] text-xs text-[#F4EFE6] placeholder:text-[#B4A9B3] focus:outline-none focus:border-[#D4B57A] focus:ring-1 focus:ring-[#D4B57A] font-mono"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 text-center text-[#B4A9B3] font-mono text-sm rounded-3xl bg-[#18131C] border border-[#342A38] p-8">
          No projects listed under this filter yet. Check the domain doors or clear the filter to view all repositories.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#18131C] border border-[#342A38] hover:border-[#D4B57A]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="mb-6">
                  <DeviceMockup
                    type={project.mockupType}
                    title={project.title}
                    domain={project.domainLabel}
                    stack={project.stack}
                    slug={project.slug}
                    repoUrl={project.repoUrl}
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#D4B57A] font-bold uppercase tracking-wider">
                    {project.domainLabel}
                  </span>
                  <span className="text-xs font-mono text-[#B4A9B3]">
                    {project.role}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#F4EFE6] mt-2 tracking-tight">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm text-[#B4A9B3] leading-relaxed">
                  {project.summary}
                </p>

                {project.disclaimer && (
                  <div className="mt-4 p-3 rounded-xl bg-[#7A2E4D]/20 border border-[#7A2E4D]/50 text-[#F4EFE6] text-[11px] font-mono flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#D4B57A]" />
                    <span>{project.disclaimer}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-5 border-t border-[#342A38] flex items-center justify-between">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#F4EFE6] hover:text-[#D4B57A] flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Repository</span>
                </a>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4B57A] hover:text-[#F4EFE6] transition-colors group"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
