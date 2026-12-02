import * as React from "react";
import { Container } from "@/components/ui/container";
import { PROFILE } from "@/data/profile";

export function StatusStrip() {
  return (
    <div className="relative z-20 border-t border-[#342A38] bg-[#0E0B10]/90 backdrop-blur-sm py-4">
      <Container size="wide">
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#B4A9B3] gap-3">
          {/* Availability */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4B57A] animate-pulse" />
            <span className="tracking-wider uppercase text-[#F4EFE6] font-semibold">
              Open to AI/ML internships &amp; applied research
            </span>
          </div>

          {/* Location */}
          <div className="tracking-wider uppercase text-[#B4A9B3]">
            {PROFILE.location} · {PROFILE.college}
          </div>

          {/* Scroll Cue */}
          <a
            href="#doors-stage"
            className="tracking-wider uppercase hover:text-[#D4B57A] transition-colors flex items-center gap-1 group text-[#B4A9B3]"
          >
            <span>Scroll to explore</span>
            <span className="group-hover:translate-y-0.5 transition-transform text-[#D4B57A]">↓</span>
          </a>
        </div>
      </Container>
    </div>
  );
}
