"use client";

import * as React from "react";
import { ExternalLink, Github, Terminal, Shield } from "lucide-react";
import { ProjectVisual } from "@/components/projects/project-visual";

interface DeviceMockupProps {
  type: "monitor" | "phone" | "none";
  title: string;
  domain: string;
  stack: string[];
  slug?: string;
  repoUrl?: string;
  liveUrl?: string;
  className?: string;
}

export function DeviceMockup({
  type,
  title,
  domain,
  slug,
  repoUrl,
  liveUrl,
  className = "",
}: DeviceMockupProps) {
  const projectSlug = slug || title.toLowerCase().replace(/\s+/g, "-");
  const displayUrl = repoUrl || `https://github.com/Adhya08/${projectSlug}`;

  if (type === "phone") {
    return (
      <div className={`relative mx-auto w-[240px] sm:w-[260px] h-[480px] sm:h-[500px] rounded-[44px] bg-[#0E0B10] border-[10px] border-[#342A38] shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col justify-between ${className}`}>
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-30 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#18131C] mr-2" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#342A38]" />
        </div>

        <div className="pt-10 px-4 pb-3 bg-gradient-to-b from-[#18131C] to-transparent flex items-center justify-between border-b border-[#342A38]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#D4B57A]" />
            <span className="text-[10px] font-mono text-[#F4EFE6] font-bold uppercase">{domain}</span>
          </div>
          <span className="text-[10px] font-mono text-[#B4A9B3]">repo</span>
        </div>

        <div className="px-3 py-2 flex-1 flex flex-col justify-center">
          <ProjectVisual slug={projectSlug} title={title} />
        </div>

        <div className="p-3 bg-[#18131C] border-t border-[#342A38] flex items-center justify-center gap-3">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-[#D4B57A] hover:text-[#F4EFE6] flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-[#D4B57A] hover:text-[#F4EFE6] flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Preview</span>
            </a>
          )}
        </div>

        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#342A38] rounded-full" />
      </div>
    );
  }

  return (
    <div className={`relative w-full rounded-2xl bg-[#0E0B10] border border-[#342A38] shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col ${className}`}>
      <div className="h-9 px-4 bg-[#211A27] border-b border-[#342A38] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#7A2E4D]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D4B57A]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F4EFE6]/30" />
        </div>

        <div className="px-3 py-0.5 rounded-full bg-[#0E0B10] border border-[#342A38] text-[10px] sm:text-xs font-mono text-[#B4A9B3] flex items-center gap-1.5 max-w-[210px] sm:max-w-xs truncate">
          <Shield className="w-3 h-3 text-[#D4B57A] flex-shrink-0" />
          <span className="truncate">{displayUrl}</span>
        </div>

        <div className="w-10 flex justify-end">
          <Terminal className="w-3.5 h-3.5 text-[#B4A9B3]" />
        </div>
      </div>

      <div className="p-3 sm:p-4 bg-gradient-to-b from-[#18131C] to-[#0E0B10]">
        <ProjectVisual slug={projectSlug} title={title} />
      </div>
    </div>
  );
}
